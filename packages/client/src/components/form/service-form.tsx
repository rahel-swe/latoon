"use client";

import { serviceSchema } from "@contracts/shared/schemas/service-schema";
import type { ServiceFormType } from "@contracts/shared/types/service-type";
import { zodResolver } from "@hookform/resolvers/zod";
import { Separator } from "@latoon/ui/components/separator";
import { toast } from "@latoon/ui/components/sonner";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import CreateHeader from "../create-header";
import ServiceFormContactSection from "./service-form-contact-section";
import ServiceFormDetailsSection from "./service-form-details-section";

const ServiceForm = () => {
  const tCommon = useTranslations("Common");
  const form = useForm<ServiceFormType>({
    resolver: zodResolver(serviceSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      address: "",
      description: "",
      availability: "",
      coverageArea: "",
      contact: {
        phone: "",
        email: "",
        website: "",
        social: {
          linkedin: "",
          facebook: "",
          twitter: "",
          whatsapp: "",
          telegram: "",
        },
      },
    },
  });
  const {
    handleSubmit,
    formState: { isDirty, isSubmitting },
  } = form;

  const commitServiceChanges = handleSubmit(async () => {
    toast.info(tCommon("toast.comingSoon"));
  });

  return (
    <>
      <CreateHeader
        type={"service"}
        mode={"new"}
        disabled={!isDirty}
        commitCreateChanges={commitServiceChanges}
        isSubmitting={isSubmitting}
      />
      <FormProvider {...form}>
        <div className="flex-1 min-h-0 overflow-y-auto app-scrollbar-style scrollbar-w-1 pb-6 flex flex-col gap-y-7 w-full">
          <ServiceFormDetailsSection />
          <Separator className="max-w-[65%] mx-auto" />
          <ServiceFormContactSection />
        </div>
      </FormProvider>
    </>
  );
};

export default ServiceForm;
