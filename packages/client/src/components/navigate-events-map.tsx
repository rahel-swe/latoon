import { Button } from "@latoon/ui/components/button";
import { useRouter as useNextIntlRouter } from "@/src/i18n/navigation";
import { useRouter } from "@bprogress/next/app";

const NavigateEventsMap = () => {
  const { push } = useRouter({
    customRouter: useNextIntlRouter,
  });

  return (
    <Button
      className="fixed bottom-22 inset-s-10"
      onClick={() => push("/feed?view=map")}
    >
      Events map
    </Button>
  );
};

export default NavigateEventsMap;
