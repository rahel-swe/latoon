// app/admin/verification/page.tsx
'use client';

import * as React from 'react';
import {
   AlertTriangle,
   Check,
   ChevronDown,
   Clock3,
   Filter,
   Flag,
   MoreHorizontal,
   Search,
   ShieldCheck,
   X,
} from 'lucide-react';
import { Button } from '@latoon/ui/components/button';
import {
   Card,
   CardHeader,
   CardDescription,
   CardTitle,
   CardContent,
} from '@latoon/ui/components/card';
import {
   Dialog,
   DialogContent,
   DialogHeader,
   DialogTitle,
   DialogDescription,
   DialogFooter,
} from '@latoon/ui/components/dialog';
import { Input } from '@latoon/ui/components/input';
import {
   Select,
   SelectTrigger,
   SelectValue,
   SelectContent,
   SelectItem,
} from '@latoon/ui/components/select';
import { Separator } from '@latoon/ui/components/separator';
import { Textarea } from '@latoon/ui/components/textarea';
import {
   Table,
   TableBody,
   TableCell,
   TableHead,
   TableHeader,
   TableRow,
} from '@latoon/ui/components/table';
import {
   Tabs,
   TabsContent,
   TabsList,
   TabsTrigger,
} from '@latoon/ui/components/tabs';
import { Badge } from '@latoon/ui/components/badge';
import {
   Drawer,
   DrawerTrigger,
   DrawerContent,
   DrawerHeader,
   DrawerTitle,
   DrawerDescription,
} from '@latoon/ui/components/drawer';
import CreateTriggerButton from '../create-trigger-button';
import { useMediaQuery } from '@/src/hooks/use-media-query';

type QueueItem = {
   id: string;
   type: 'Event Post' | 'Service Entry' | 'Help Entry' | 'Verify Item Entry';
   title: string;
   owner: string;
   submittedAt: string;
   trust: 'High' | 'Medium' | 'Low';
   status: 'Pending' | 'Needs Edits' | 'Approved' | 'Rejected';
   reason: string;
   location?: string;
};

const items: QueueItem[] = [
   {
      id: 'VP-1042',
      type: 'Event Post',
      title: 'Community Health Workshop',
      owner: 'Nadia K.',
      submittedAt: '2m ago',
      trust: 'High',
      status: 'Pending',
      reason: 'New event with verified organizer profile.',
      location: 'Kabul',
   },
   {
      id: 'SR-2201',
      type: 'Service Entry',
      title: 'Ariana Design Studio',
      owner: 'A. Rahimi',
      submittedAt: '11m ago',
      trust: 'Medium',
      status: 'Needs Edits',
      reason: 'Missing service categories and contact proof.',
      location: 'Herat',
   },
   {
      id: 'HL-8810',
      type: 'Help Entry',
      title: 'Mentor for React Beginners',
      owner: 'Sameer D.',
      submittedAt: '24m ago',
      trust: 'High',
      status: 'Pending',
      reason: 'Trusted contributor, needs content review.',
      location: 'Remote',
   },
   {
      id: 'VI-4420',
      type: 'Verify Item Entry',
      title: 'University ID Check',
      owner: 'Ops Team',
      submittedAt: '1h ago',
      trust: 'Low',
      status: 'Rejected',
      reason: 'Insufficient evidence and mismatch in document metadata.',
      location: 'Internal',
   },
];

function statusTone(status: QueueItem['status']) {
   switch (status) {
      case 'Pending':
         return 'secondary';
      case 'Needs Edits':
         return 'outline';
      case 'Approved':
         return 'default';
      case 'Rejected':
         return 'destructive';
   }
}

function trustTone(trust: QueueItem['trust']) {
   switch (trust) {
      case 'High':
         return 'default';
      case 'Medium':
         return 'secondary';
      case 'Low':
         return 'outline';
   }
}

export default function VerificationAdminDemo() {
   const [selected, setSelected] = React.useState<QueueItem>(items[0]);
   const [open, setOpen] = React.useState(false);
   const isMobile = useMediaQuery('(max-width: 768px)');
   const [openDecision, setOpenDecision] = React.useState(false);
   const [decision, setDecision] = React.useState<
      'approve' | 'edit' | 'reject'
   >('approve');

   return (
      <div className="p-4 md:p-6">
         <div className="mx-auto max-w-7xl space-y-6">
            {/* HEADER */}
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
               <div>
                  <p className="text-sm text-muted-foreground">
                     Review high-trust content across event posts, service
                     entries, help entries, and verify/item entries.
                  </p>
               </div>

               <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary">24 pending</Badge>
                  <Badge variant="outline">6 needs edits</Badge>
                  <Badge variant="default">98.6% SLA</Badge>
               </div>
            </div>

            {/* STATS */}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
               <Card>
                  <CardHeader className="pb-2">
                     <CardDescription>Pending queue</CardDescription>
                     <CardTitle className="text-2xl">24</CardTitle>
                  </CardHeader>
               </Card>
               <Card>
                  <CardHeader className="pb-2">
                     <CardDescription>Needs edits</CardDescription>
                     <CardTitle className="text-2xl">6</CardTitle>
                  </CardHeader>
               </Card>
               <Card>
                  <CardHeader className="pb-2">
                     <CardDescription>Approved today</CardDescription>
                     <CardTitle className="text-2xl">81</CardTitle>
                  </CardHeader>
               </Card>
               <Card>
                  <CardHeader className="pb-2">
                     <CardDescription>Median review time</CardDescription>
                     <CardTitle className="text-2xl">3m 12s</CardTitle>
                  </CardHeader>
               </Card>
            </div>

            <Card>
               <CardHeader className="pb-4">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                     <div>
                        <CardTitle>Review queue</CardTitle>
                        <CardDescription>
                           Cross-domain moderation surface for verified and
                           high-trust entities.
                        </CardDescription>
                     </div>

                     <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                        <div className="relative w-full sm:w-[280px]">
                           <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                           <Input
                              className="pl-9 w-full"
                              placeholder="Search title, owner, ID..."
                           />
                        </div>
                        <Button
                           variant="outline"
                           className="gap-2 w-full sm:w-auto"
                        >
                           <Filter className="h-4 w-4" />
                           Filters
                        </Button>
                     </div>
                  </div>
               </CardHeader>

               <CardContent>
                  <Tabs defaultValue="all" className="space-y-4">
                     {/* <TabsList className="min-w-0 overflow-x-auto scrollbar-none max-w-[80%]">
                        <TabsTrigger value="all">All</TabsTrigger>
                        <TabsTrigger value="event">Event posts</TabsTrigger>
                        <TabsTrigger value="service">
                           Service / directory
                        </TabsTrigger>
                        <TabsTrigger value="help">Help entries</TabsTrigger>
                        <TabsTrigger value="verify">Verify / item</TabsTrigger>
                     </TabsList> */}

                     <TabsContent value="all" className="space-y-4">
                        <div className="grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
                           {/* TABLE */}
                           <div className="rounded-lg border overflow-x-auto">
                              <Table className="min-w-[200px]">
                                 <TableHeader>
                                    <TableRow>
                                       <TableHead>Item</TableHead>
                                       <TableHead>Type</TableHead>
                                       <TableHead>Trust</TableHead>
                                       <TableHead>Status</TableHead>
                                       <TableHead>Submitted</TableHead>
                                       <TableHead className="text-right">
                                          Action
                                       </TableHead>
                                    </TableRow>
                                 </TableHeader>
                                 <TableBody>
                                    {items.map((item) => (
                                       <TableRow
                                          key={item.id}
                                          className="cursor-pointer"
                                          onClick={() => {
                                             setSelected(item);
                                             setOpen(true);
                                          }}
                                       >
                                          <TableCell>
                                             <div className="space-y-1">
                                                <div className="font-medium">
                                                   {item.title}
                                                </div>
                                                <div className="text-xs text-muted-foreground">
                                                   {item.id} · {item.owner}
                                                </div>
                                             </div>
                                          </TableCell>
                                          <TableCell>{item.type}</TableCell>
                                          <TableCell>
                                             <Badge
                                                variant={trustTone(item.trust)}
                                             >
                                                {item.trust}
                                             </Badge>
                                          </TableCell>
                                          <TableCell>
                                             <Badge
                                                variant={statusTone(
                                                   item.status
                                                )}
                                             >
                                                {item.status}
                                             </Badge>
                                          </TableCell>
                                          <TableCell>
                                             {item.submittedAt}
                                          </TableCell>
                                          <TableCell className="text-right">
                                             <Button
                                                variant="ghost"
                                                size="icon"
                                             >
                                                <MoreHorizontal className="h-4 w-4" />
                                             </Button>
                                          </TableCell>
                                       </TableRow>
                                    ))}
                                 </TableBody>
                              </Table>
                           </div>

                           {/* DETAIL PANEL */}
                           {isMobile ? (
                              <DetailDrawer open={open} onOpenChange={setOpen}>
                                 <CardHeader>
                                    <div className="flex items-start justify-between gap-3">
                                       <div>
                                          <CardTitle className="text-lg">
                                             {selected.title}
                                          </CardTitle>
                                          <CardDescription>
                                             {selected.id} · {selected.type} ·{' '}
                                             {selected.owner}
                                          </CardDescription>
                                       </div>
                                       <Badge
                                          variant={statusTone(selected.status)}
                                       >
                                          {selected.status}
                                       </Badge>
                                    </div>
                                 </CardHeader>

                                 <CardContent className="space-y-4">
                                    <div className="grid gap-3 text-sm">
                                       <div className="flex items-center justify-between">
                                          <span className="text-muted-foreground">
                                             Trust level
                                          </span>
                                          <Badge
                                             variant={trustTone(selected.trust)}
                                          >
                                             {selected.trust}
                                          </Badge>
                                       </div>
                                       <div className="flex items-center justify-between">
                                          <span className="text-muted-foreground">
                                             Location
                                          </span>
                                          <span>
                                             {selected.location ?? '—'}
                                          </span>
                                       </div>
                                       <div className="flex items-center justify-between">
                                          <span className="text-muted-foreground">
                                             Submitted
                                          </span>
                                          <span>{selected.submittedAt}</span>
                                       </div>
                                    </div>

                                    <Separator />

                                    <div className="space-y-2">
                                       <p className="text-sm font-medium">
                                          Review signal
                                       </p>
                                       <div className="flex items-start gap-2 rounded-lg border p-3 text-sm">
                                          <Clock3 className="mt-0.5 h-4 w-4 text-muted-foreground" />
                                          <p className="text-muted-foreground">
                                             {selected.reason}
                                          </p>
                                       </div>
                                    </div>

                                    <div className="flex flex-col sm:flex-row gap-2">
                                       <Button
                                          className="flex-1 gap-2"
                                          onClick={() => {
                                             setDecision('approve');
                                             setOpenDecision(true);
                                          }}
                                       >
                                          <Check className="h-4 w-4" />
                                          Approve
                                       </Button>
                                       <Button
                                          variant="outline"
                                          className="flex-1 gap-2"
                                          onClick={() => {
                                             setDecision('edit');
                                             setOpenDecision(true);
                                          }}
                                       >
                                          <Flag className="h-4 w-4" />
                                          Needs edits
                                       </Button>
                                    </div>

                                    <Button
                                       variant="destructive"
                                       className="w-full gap-2"
                                       onClick={() => {
                                          setDecision('reject');
                                          setOpenDecision(true);
                                       }}
                                    >
                                       <X className="h-4 w-4" />
                                       Reject
                                    </Button>
                                 </CardContent>
                              </DetailDrawer>
                           ) : (
                              <Card className="h-fit w-full">
                                 <CardHeader>
                                    <div className="flex items-start justify-between gap-3">
                                       <div>
                                          <CardTitle className="text-lg">
                                             {selected.title}
                                          </CardTitle>
                                          <CardDescription>
                                             {selected.id} · {selected.type} ·{' '}
                                             {selected.owner}
                                          </CardDescription>
                                       </div>
                                       <Badge
                                          variant={statusTone(selected.status)}
                                       >
                                          {selected.status}
                                       </Badge>
                                    </div>
                                 </CardHeader>

                                 <CardContent className="space-y-4">
                                    <div className="grid gap-3 text-sm">
                                       <div className="flex items-center justify-between">
                                          <span className="text-muted-foreground">
                                             Trust level
                                          </span>
                                          <Badge
                                             variant={trustTone(selected.trust)}
                                          >
                                             {selected.trust}
                                          </Badge>
                                       </div>
                                       <div className="flex items-center justify-between">
                                          <span className="text-muted-foreground">
                                             Location
                                          </span>
                                          <span>
                                             {selected.location ?? '—'}
                                          </span>
                                       </div>
                                       <div className="flex items-center justify-between">
                                          <span className="text-muted-foreground">
                                             Submitted
                                          </span>
                                          <span>{selected.submittedAt}</span>
                                       </div>
                                    </div>

                                    <Separator />

                                    <div className="space-y-2">
                                       <p className="text-sm font-medium">
                                          Review signal
                                       </p>
                                       <div className="flex items-start gap-2 rounded-lg border p-3 text-sm">
                                          <Clock3 className="mt-0.5 h-4 w-4 text-muted-foreground" />
                                          <p className="text-muted-foreground">
                                             {selected.reason}
                                          </p>
                                       </div>
                                    </div>

                                    <div className="flex flex-col sm:flex-row gap-2">
                                       <Button
                                          className="flex-1 gap-2"
                                          onClick={() => {
                                             setDecision('approve');
                                             setOpenDecision(true);
                                          }}
                                       >
                                          <Check className="h-4 w-4" />
                                          Approve
                                       </Button>
                                       <Button
                                          variant="outline"
                                          className="flex-1 gap-2"
                                          onClick={() => {
                                             setDecision('edit');
                                             setOpenDecision(true);
                                          }}
                                       >
                                          <Flag className="h-4 w-4" />
                                          Needs edits
                                       </Button>
                                    </div>

                                    <Button
                                       variant="destructive"
                                       className="w-full gap-2"
                                       onClick={() => {
                                          setDecision('reject');
                                          setOpenDecision(true);
                                       }}
                                    >
                                       <X className="h-4 w-4" />
                                       Reject
                                    </Button>
                                 </CardContent>
                              </Card>
                           )}
                        </div>
                     </TabsContent>

                     {['event', 'service', 'help', 'verify'].map((tab) => (
                        <TabsContent key={tab} value={tab}>
                           <Card>
                              <CardContent className="py-10 text-center text-sm text-muted-foreground">
                                 Filtered queue for{' '}
                                 <span className="font-medium">{tab}</span>{' '}
                                 would render here.
                              </CardContent>
                           </Card>
                        </TabsContent>
                     ))}
                  </Tabs>
               </CardContent>
            </Card>

            <Dialog open={openDecision} onOpenChange={setOpenDecision}>
               <DialogContent>
                  <DialogHeader>
                     <DialogTitle>
                        {decision === 'approve' && 'Approve item'}
                        {decision === 'edit' && 'Request edits'}
                        {decision === 'reject' && 'Reject item'}
                     </DialogTitle>
                     <DialogDescription>
                        Add a short note for the moderation log. This is visible
                        to internal reviewers.
                     </DialogDescription>
                  </DialogHeader>

                  <div className="space-y-3">
                     <div className="grid gap-2">
                        <label className="text-sm font-medium">
                           Decision note
                        </label>
                        <Textarea placeholder="Add context, verification notes, or next steps..." />
                     </div>

                     <div className="grid gap-2">
                        <label className="text-sm font-medium">
                           Reason code
                        </label>
                        <Select defaultValue="policy">
                           <SelectTrigger>
                              <SelectValue placeholder="Choose a reason" />
                           </SelectTrigger>
                           <SelectContent>
                              <SelectItem value="policy">
                                 Policy alignment
                              </SelectItem>
                              <SelectItem value="proof">
                                 Proof verified
                              </SelectItem>
                              <SelectItem value="missing">
                                 Missing information
                              </SelectItem>
                              <SelectItem value="spam">Spam / abuse</SelectItem>
                           </SelectContent>
                        </Select>
                     </div>
                  </div>

                  <DialogFooter>
                     <Button
                        variant="outline"
                        onClick={() => setOpenDecision(false)}
                     >
                        Cancel
                     </Button>
                     <Button onClick={() => setOpenDecision(false)}>
                        Save decision
                     </Button>
                  </DialogFooter>
               </DialogContent>
            </Dialog>
         </div>
      </div>
   );
}

const DetailDrawer = ({
   children,
   open,
   onOpenChange,
}: {
   children: React.ReactNode;
   open: boolean;
   onOpenChange: (open: boolean) => void;
}) => {
   return (
      <Drawer open={open} onOpenChange={onOpenChange}>
         <DrawerContent>{children}</DrawerContent>
      </Drawer>
   );
};
