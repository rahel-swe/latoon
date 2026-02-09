'use client';

import {
  Menubar,
  MenubarContent,
  MenubarMenu,
  MenubarTrigger,
} from '@latoon/ui/components/menubar';
import { Bell, LucideIcon } from 'lucide-react';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@latoon/ui/components/tabs';

const NotificationMenu = ({ icon: Icon }: { icon?: LucideIcon }) => {
  return (
    <Menubar className="border-none bg-transparent shadow-none">
      <MenubarMenu>
        <MenubarTrigger className="rounded-sm p-2 bg-secondary">
          {Icon ? <Icon className="size-5" /> : <Bell className="size-5" />}
        </MenubarTrigger>

        <MenubarContent className="mx-3 max-w-[20rem] md:max-w-96">
          <Tabs className="p-3 pt-2" defaultValue="all">
            <TabsList className="mx-auto bg-transparent flex gap-4">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="comments">Comments</TabsTrigger>
              <TabsTrigger value="message">Messages</TabsTrigger>
            </TabsList>
            <TabsContent value="all">
              <p className="text-sm">All notification</p>
              {/* <RecentPosts posts={samplePosts} /> */}
            </TabsContent>
            <TabsContent value="comments">
              <p className="text-sm">Comments Notifications</p>
            </TabsContent>
            <TabsContent value="message">
              <p className="text-sm">Messages Notifications</p>
            </TabsContent>
          </Tabs>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
};

export default NotificationMenu;
