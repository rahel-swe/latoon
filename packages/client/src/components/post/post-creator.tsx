import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import UserAvatar from '@/components/user-avatar';
import { authClient } from '@/lib/auth-client';
import { ArrowBigRightDash, DollarSign, MapPin } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { postSchema, type PostFormValues, type PostType } from 'shared';
import AddPostMedia from './add-post-media';
import PostMediaPreview from './post-media-preview';
import PostTypeBadge from './post-type-badge';
import IconInput from '../form/icon-input';
import PostLocationInput from '../form/post-location-input';
import { usePostDraftStore } from '@/store/post-draft-store';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';

export default function PostCreator() {
  const { type } = useParams<{ type: PostType }>();
  const { data, isPending } = authClient.useSession();
  const { locationUrl, media } = usePostDraftStore();

  const form = useForm({
    resolver: zodResolver(postSchema),
    defaultValues: {
      type,
      locationUrl,
      category: 'documents',
      media,
    },
    mode: 'onChange',
  });

  useEffect(() => {
    form.setValue('media', media, { shouldValidate: true });
    form.setValue('locationUrl', locationUrl, { shouldValidate: true });
  }, [media, form, locationUrl]);

  const onSubmit = (values: PostFormValues) => {
    console.log('Submit Post Payload', values);
    // TODO: send to API
  };

  if (isPending) return <p>Loading...</p>;

  return (
    <Card className="w-full transition border-border/30">
      <CardHeader className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <UserAvatar user={data!.user} className="size-12" />
          <div className="grid gap-2">
            <p className="text-sm font-semibold">
              Khatibullah {data?.user.name}
            </p>
            <PostTypeBadge postType={type} />
          </div>
        </div>

        <Button
          className="cursor-pointer"
          onClick={form.handleSubmit(onSubmit)}
          disabled={!form.formState.isValid}
          size={'icon-lg'}
        >
          <ArrowBigRightDash />
        </Button>
      </CardHeader>

      <CardContent className="grid gap-4 flex-1">
        <Textarea
          placeholder="Lost, found, urgent, or helpful — drop the details..."
          {...form.register('content')}
          className="text-wrap wrap-break-word max-w-[88dvw] overflow-auto resize-none scroll-smooth scrollbar-hide max-h-56 border-border/30 focus-visible:border-border/90 rounded-sm dark:bg-transparent focus-visible:ring-ring/0"
        />

        {form.formState.errors.content && (
          <p className="text-red-400 text-sm">
            {form.formState.errors.content.message}
            {form.formState.errors.root?.message}
          </p>
        )}

        <AddPostMedia />

        <PostMediaPreview />

        <div className="flex items-start gap-2">
          <IconInput
            placeholder="Reward"
            type="number"
            {...form.register('compensation')}
            className={
              'hide-number-icon max-w-24 focus:w-24 transition-all transition-discrete'
            }
            icon={DollarSign}
            iconClassName="text-yellow-500"
          />

          <PostLocationInput />

          <Button
            variant="ghost"
            size={'sm'}
            className="font-light underline ml-auto"
            asChild
          >
            <a
              href={locationUrl || 'https://maps.google.com'}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MapPin className="text-blue-500 dark:text-blue-200 " /> Go To Map
            </a>
          </Button>
        </div>
      </CardContent>

      <CardFooter className="flex justify-between items-center"></CardFooter>
    </Card>
  );
}
