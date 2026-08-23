import React, { useState } from 'react';
import { AppLayout } from '../components/layout/AppLayout';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';

const MOCK_REPORTS = [
  { id: 'r1', targetId: 'c2', targetType: 'CONTRIBUTION', reason: 'Fake/misleading content', description: 'This book doesn\'t exist.', status: 'PENDING', reportedBy: 'u4' },
  { id: 'r2', targetId: 'u5', targetType: 'USER', reason: 'Inappropriate behaviour', description: 'Sent rude messages.', status: 'REVIEWING', reportedBy: 'u1' }
];

export const Reports = () => {
  const [reports, setReports] = useState(MOCK_REPORTS);

  const resolveReport = (id: string) => {
    setReports(reports.map(r => r.id === id ? { ...r, status: 'RESOLVED' } : r));
  };

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Admin Reports Dashboard</h1>
          <Badge variant="danger">Admin Only</Badge>
        </div>
        
        <div className="flex flex-col gap-4">
          {reports.map(report => (
            <Card key={report.id}>
              <CardHeader>
                <div className="flex justify-between">
                  <div>
                    <Badge variant="outline" className="mb-2">Target: {report.targetType}</Badge>
                    <CardTitle className="text-xl text-danger-600">{report.reason}</CardTitle>
                  </div>
                  <Badge variant={report.status === 'RESOLVED' ? 'success' : report.status === 'PENDING' ? 'warning' : 'primary'}>
                    {report.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="font-medium text-sm">Description:</p>
                <p className="text-muted mt-1 p-3 bg-gray-50 rounded-md border">{report.description}</p>
                <p className="text-xs text-muted mt-4">Reported By: {report.reportedBy} • Target ID: {report.targetId}</p>
              </CardContent>
              <CardFooter className="justify-end gap-2 bg-gray-50">
                {report.status !== 'RESOLVED' && (
                  <Button variant="outline" size="sm" onClick={() => resolveReport(report.id)}>Mark as Resolved</Button>
                )}
                {report.status === 'RESOLVED' && <span className="text-sm text-success-600 font-medium">Action taken</span>}
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </AppLayout>
  );
};
