import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { calls } from "@/lib/data";

export default function ActiveCallsPage() {
  return (
    <Card className="rounded-2xl shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline">Call Monitoring</CardTitle>
        <CardDescription>
          A live feed of all active and recent calls.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Caller</TableHead>
              <TableHead>Call Type</TableHead>
              <TableHead className="hidden md:table-cell">Status</TableHead>
              <TableHead className="hidden md:table-cell">Duration</TableHead>
              <TableHead>Timestamp</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {calls.map((call) => (
              <TableRow key={call.id}>
                <TableCell>
                  <div className="font-medium">{call.caller.name}</div>
                  <div className="hidden text-sm text-muted-foreground md:inline">
                    {call.caller.number}
                  </div>
                </TableCell>
                <TableCell>{call.callType}</TableCell>
                <TableCell className="hidden md:table-cell">
                  <Badge 
                    className={`
                      ${call.status === 'Completed' ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' : ''}
                      ${call.status === 'In Progress' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300' : ''}
                      ${call.status === 'Failed' ? 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300' : ''}
                    `}
                    variant="outline"
                  >
                    {call.status}
                  </Badge>
                </TableCell>
                <TableCell className="hidden md:table-cell">{call.duration}</TableCell>
                <TableCell>{call.timestamp}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
