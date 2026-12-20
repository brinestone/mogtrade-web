import { inject, Service } from '@angular/core';
import { EMPTY, Observable, Subject, catchError, of, switchMap, throwError } from 'rxjs';
import { webSocket, WebSocketSubject } from 'rxjs/webSocket';
import { RealtimeService } from '@mogtrade/sdk/services';
import { environment } from 'src/environments/environment';

type WSMessage = {
  type: string;
  channel?: string;
  event?: string;
  ts?: string;
  data?: unknown;
  id?: string;
};

type SubscribeRequest = {
  op: 'subscribe';
  channels: string[];
  id: string;
};

type UnsubscribeRequest = {
  op: 'unsubscribe';
  channels: string[];
  id: string;
};

type PingRequest = {
  op: 'ping';
  id: string;
};

type ConnectionStatus = 'disconnecting' | 'connecting' | 'connected' | 'disconnected' | 'error';

type RequestTracker = {
  resolve: (value: unknown) => void;
  reject: (error: Error) => void;
};

const WS_PATH = environment.realtimePath;

@Service()
export class RealtimeClient {
  private readonly realtimeService = inject(RealtimeService);

  private socket?: WebSocketSubject<unknown>;
  private readonly messagesSubject = new Subject<WSMessage>();
  private readonly statusSubject = new Subject<ConnectionStatus>();
  private readonly pendingRequests = new Map<string, RequestTracker>();

  readonly messages$: Observable<WSMessage> = this.messagesSubject.asObservable();
  readonly connectionStatus$: Observable<ConnectionStatus> = this.statusSubject.asObservable();

  connect(): Observable<void> {
    if (this.socket) {
      return EMPTY;
    }

    this.statusSubject.next('connecting');

    return this.realtimeService.getRealtimeTicket({ withCredentials: true }).pipe(
      catchError(() => of({ ticket: undefined })),
      switchMap((response) => {
        const ticket = (response as { ticket?: string })?.ticket;
        const wsUrl = `${environment.apiOrigin}${WS_PATH}${ticket ? `?ticket=${ticket}` : ''}`;

        this.socket = webSocket<unknown>({
          url: wsUrl,
          WebSocketCtor: typeof WebSocket !== 'undefined' ? WebSocket : undefined,
          deserializer: (msg: MessageEvent) => {
            try {
              return JSON.parse(msg.data);
            } catch {
              return msg.data;
            }
          },
          serializer: (msg: unknown) => JSON.stringify(msg),
          closeObserver: {
            next: () => {
              if (this.socket) {
                this.statusSubject.next('disconnected');
              }
            },
          },
          closingObserver: {
            next: () => {
              if (this.socket) {
                this.statusSubject.next('disconnecting');
              }
            },
          },
          openObserver: {
            next: () => {
              if (this.socket) {
                this.statusSubject.next('connected');
              }
            },
          },
        });

        const socket = this.socket;

        socket.subscribe({
          next: (msg) => this.handleIncomingMessage(msg),
          error: (err) => {
            console.error('WebSocket error:', err);
            this.statusSubject.next('error');
            this.socket = undefined;
            this.messagesSubject.complete();
            this.failAllPending(new Error('WebSocket error'));
          },
          complete: () => {
            this.statusSubject.next('disconnected');
            this.socket = undefined;
            this.messagesSubject.complete();
            this.failAllPending(new Error('WebSocket disconnected'));
          },
        });

        return of(void 0);
      }),
      catchError((err) => {
        this.statusSubject.next('error');
        this.socket = undefined;
        this.failAllPending(err);
        return of(void 0);
      }),
    );
  }

  disconnect(): void {
    this.socket?.complete();
    this.socket = undefined;
    this.statusSubject.next('disconnected');
    this.failAllPending(new Error('WebSocket disconnected'));
    this.pendingRequests.clear();
  }

  subscribe(channels: string[], id?: string): Observable<unknown> {
    const requestId = id || `sub-${Date.now()}`;
    const request: SubscribeRequest = { op: 'subscribe', channels, id: requestId };
    return this.sendRequest(request);
  }

  unsubscribe(channels: string[], id?: string): Observable<unknown> {
    const requestId = id || `unsub-${Date.now()}`;
    const request: UnsubscribeRequest = { op: 'unsubscribe', channels, id: requestId };
    return this.sendRequest(request);
  }

  ping(id?: string): Observable<unknown> {
    const requestId = id || `ping-${Date.now()}`;
    const request: PingRequest = { op: 'ping', id: requestId };
    return this.sendRequest(request);
  }

  private sendRequest(request: unknown): Observable<unknown> {
    const socket = this.socket;
    if (!socket) {
      return throwError(() => new Error('WebSocket not connected'));
    }

    const id = (request as { id?: string }).id;
    if (!id) {
      socket.next(request);
      return EMPTY;
    }

    return new Observable<unknown>((subscriber) => {
      this.pendingRequests.set(id, {
        resolve: (value) => subscriber.next(value),
        reject: (error) => subscriber.error(error),
      });

      socket.next(request);

      return () => {
        this.pendingRequests.delete(id);
      };
    });
  }

  private handleIncomingMessage(msg: unknown): void {
    const message = msg as WSMessage;

    // Handle pong responses to ping requests
    if (message.type === 'pong' && message.id) {
      const pending = this.pendingRequests.get(message.id);
      if (pending) {
        pending.resolve(message);
        this.pendingRequests.delete(message.id);
      }
      return;
    }

    // Handle subscribed/unsubscribed responses
    if ((message.type === 'subscribed' || message.type === 'unsubscribed') && message.id) {
      const pending = this.pendingRequests.get(message.id);
      if (pending) {
        pending.resolve(message);
        this.pendingRequests.delete(message.id);
      }
      return;
    }

    // Handle server-initiated ping (heartbeat)
    if (message.type === 'ping') {
      this.socket?.next({ op: 'ping' });
      return;
    }

    // Emit all other messages to subscribers
    this.messagesSubject.next(message);
  }

  private failAllPending(error: Error): void {
    this.pendingRequests.forEach((tracker) => tracker.reject(error));
    this.pendingRequests.clear();
  }
}
