import {
  Menubar,
  MenubarContent,
  MenubarMenu,
  MenubarTrigger,
} from '@/components/ui/menubar';
import { samplePosts } from '@/constants/posts';
import { Bell } from 'lucide-react';
import { RecentPosts } from './recent-posts';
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
        <MenubarContent className="mx-3 max-w-[20rem] md:max-w-120">
          <Tabs className="p-3 pt-2" defaultValue="recent">
            <TabsList className="mx-auto bg-transparent flex gap-4">
              <TabsTrigger value="recent">Recent</TabsTrigger>
              <TabsTrigger value="comments">Comments</TabsTrigger>
              <TabsTrigger value="message">Messages</TabsTrigger>
            </TabsList>
            <TabsContent value="recent">
              <RecentPosts posts={samplePosts} />
            </TabsContent>
            <TabsContent value="comments">
              <h2>Comments Notifications</h2>
            </TabsContent>
            <TabsContent value="message">
              <h2>Messages Notifications</h2>
            </TabsContent>
          </Tabs>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
};

export default NotificationMenubar;
