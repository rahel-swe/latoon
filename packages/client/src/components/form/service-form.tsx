"use client";

import { serviceSchema } from "@contracts/shared/schemas/service-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@latoon/ui/components/button";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";

const ServiceForm = () => {
  const tCreate = useTranslations("Create");
  const form = useForm({
    resolver: zodResolver(serviceSchema),
  });
  const {} = form;

  return (
    <div>
      ServiceForm
      <Button
        className="absolute top-4 inset-e-4"
        // disabled={!isValid || isSubmitting || !isDirty}
        // onClick={commitPostChanges}
      >
        {tCreate("submitButton.service")}
        {/* {isSubmitting && <Spinner strokeWidth={3} />} */}
      </Button>
    </div>
  );
};

export default ServiceForm;
