import React from 'react';
import { AppLayout } from '../components/layout/AppLayout';
import { Card, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { formatDistanceToNow } from 'date-fns';

const MOCK_NOTIFICATIONS = [
  { id: '1', type: 'REQUEST', message: 'Alex requested to join your carpool.', read: false, createdAt: new Date().toISOString() },
  { id: '2', type: 'ACCEPTED', message: 'Sarah accepted your request to borrow Engineering Graphics.', read: true, createdAt: new Date(Date.now() - 3600000).toISOString() },
  { id: '3', type: 'COMPLETED', message: 'Your carpool contribution is marked complete. Your reputation increased!', read: true, createdAt: new Date(Date.now() - 86400000).toISOString() }
];

export const Notifications = () => {
  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Notifications</h1>
        
        <div className="flex flex-col gap-4">
          {MOCK_NOTIFICATIONS.map(notification => (
            <Card key={notification.id} className={!notification.read ? 'border-primary-500 shadow-sm' : ''}>
              <CardContent className="p-4 flex gap-4 items-start">
                <div className={`w-2 h-2 mt-2 rounded-full flex-shrink-0 ${!notification.read ? 'bg-primary-600' : 'bg-transparent'}`} />
                <div className="flex-1">
                  <p className={!notification.read ? 'font-medium' : 'text-gray-700'}>{notification.message}</p>
                  <p className="text-xs text-muted mt-1">{formatDistanceToNow(new Date(notification.createdAt), { addSuffix: true })}</p>
                </div>
                <Badge variant="outline">{notification.type}</Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AppLayout>
  );
};
