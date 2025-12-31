import {
  Menubar,
  MenubarContent,
  MenubarMenu,
  MenubarTrigger,
} from '@/components/ui/menubar';
import { Bell } from 'lucide-react';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

const NotificationMenubar = () => {
  return (
    <Menubar className="border-none shadow-none">
      <MenubarMenu>
        <MenubarTrigger className="rounded-full border-none focus:bg-transparent data-[state=open]:bg-transparent cursor-pointer">
          <Button variant={'outline'} size={'icon-sm'}>
            <Bell />
          </Button>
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

export default NotificationMenubar;
