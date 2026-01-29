'use client';

import {
  Menubar,
  MenubarContent,
  MenubarMenu,
  MenubarTrigger,
} from '@latoon/ui/components/menubar';
import { Bell } from 'lucide-react';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@latoon/ui/components/tabs';

const NotificationMenu = () => {
  return (
    <Menubar className="border-none bg-transparent shadow-none">
      <MenubarMenu>
        <MenubarTrigger className="app_header-menubar-trigger rounded-full p-[0.45rem]">
          <Bell />
        </MenubarTrigger>
        <MenubarContent className="mx-3 max-w-[20rem] md:max-w-96 mt-3">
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
