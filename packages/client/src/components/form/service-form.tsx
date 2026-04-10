"use client";

import { serviceSchema } from "@contracts/shared/schemas/service-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import CreateHeader from "../create-header";
import { toast } from "@latoon/ui/components/sonner";

const ServiceForm = () => {
  const tCommon = useTranslations("Common");
  const form = useForm({
    resolver: zodResolver(serviceSchema),
  });
  const {} = form;

  return (
    <>
      <CreateHeader
        type={"service"}
        mode={"new"}
        disabled={false}
        commitPostChanges={async () => {
          toast.info(tCommon("toast.comingSoon"));
        }}
        isSubmitting={false}
      />
      <p>ServiceForm</p>
    </>
  );
};

export default ServiceForm;
