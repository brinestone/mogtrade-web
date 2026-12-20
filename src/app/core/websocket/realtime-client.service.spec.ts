import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { RealtimeService } from '@mogtrade/sdk/services';
import { firstValueFrom, of } from 'rxjs';
import { WebSocketSubject } from 'rxjs/webSocket';
import { RealtimeClient } from './ws.service';

import * as webSocketModule from 'rxjs/webSocket';

type SocketHandlers = {
  next: (msg: unknown) => void;
  error: (err: unknown) => void;
  complete: () => void;
};

describe('RealtimeClient', () => {
  let service: RealtimeClient;
  let realtimeServiceMock: { getRealtimeTicket: () => unknown };
  let socketMock: { next: (msg: unknown) => void; complete: () => void; subscribe: (handlers: SocketHandlers) => void };
  let socketHandlers: SocketHandlers | undefined;
  let lastNextCall: unknown | undefined;

  beforeEach(() => {
    lastNextCall = undefined;
    socketHandlers = undefined;

    realtimeServiceMock = {
      getRealtimeTicket: () => of({ ticket: 't-1' }),
    };

    socketMock = {
      next: (msg: unknown) => {
        lastNextCall = msg;
      },
      complete: () => {},
      subscribe: (handlers: SocketHandlers) => {
        socketHandlers = handlers;
      },
    };

    TestBed.configureTestingModule({
      providers: [
        RealtimeClient,
        { provide: PLATFORM_ID, useValue: 'browser' },
        { provide: RealtimeService, useValue: realtimeServiceMock },
      ],
    });

    service = TestBed.inject(RealtimeClient);

    // Mock webSocket factory to return our mock socket
    vi.spyOn(webSocketModule, 'webSocket').mockReturnValue(
      socketMock as unknown as WebSocketSubject<unknown>
    );
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should emit connecting status before connection', async () => {
    const statuses: string[] = [];
    const sub = service.connectionStatus$.subscribe((s) => statuses.push(s));
    await firstValueFrom(service.connect());
    expect(statuses).toContain('connecting');
    sub.unsubscribe();
  });

  it('should subscribe to channels with correct message format', async () => {
    await firstValueFrom(service.connect());
    service.subscribe(['ticker:BTC-USD'], 'req-1').subscribe();
    expect(lastNextCall).toEqual({
      op: 'subscribe',
      channels: ['ticker:BTC-USD'],
      id: 'req-1',
    });
  });

  it('should unsubscribe from channels with correct message format', async () => {
    await firstValueFrom(service.connect());
    service.unsubscribe(['ticker:BTC-USD'], 'req-2').subscribe();
    expect(lastNextCall).toEqual({
      op: 'unsubscribe',
      channels: ['ticker:BTC-USD'],
      id: 'req-2',
    });
  });

  it('should send ping with correct message format', async () => {
    await firstValueFrom(service.connect());
    service.ping('req-3').subscribe();
    expect(lastNextCall).toEqual({
      op: 'ping',
      id: 'req-3',
    });
  });

  it('should auto-respond to server ping with client ping', async () => {
    await firstValueFrom(service.connect());
    // Simulate server-initiated ping through socket handler
    socketHandlers?.next({ type: 'ping' });
    expect(lastNextCall).toEqual({ op: 'ping' });
  });

  it('should emit messages via messages$ subject', async () => {
    const messages: unknown[] = [];
    const sub = service.messages$.subscribe((m) => messages.push(m));
    await firstValueFrom(service.connect());
    socketHandlers?.next({
      type: 'ticker',
      channel: 'ticker:BTC-USD',
      data: { price: 45000 },
      ts: '2024-01-01T00:00:00Z',
    });
    expect(messages).toContainEqual({
      type: 'ticker',
      channel: 'ticker:BTC-USD',
      data: { price: 45000 },
      ts: '2024-01-01T00:00:00Z',
    });
    sub.unsubscribe();
  });

  it('should reject pending requests on disconnect', async () => {
    await firstValueFrom(service.connect());
    let errorReceived = false;
    service.subscribe(['ticker:BTC-USD']).subscribe({
      error: () => {
        errorReceived = true;
      },
    });
    service.disconnect();
    expect(errorReceived).toBe(true);
  });
});
