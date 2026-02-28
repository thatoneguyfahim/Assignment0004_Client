import { Wifi, Zap } from "lucide-react";
import { Cross } from "lucide-react"
import { Pill } from "lucide-react"
import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";

interface Hero115Props {
  icon?: React.ReactNode;
  heading?: string;
  description?: string;
  button?: {
    text?: string;
    icon?: React.ReactNode;
    url?: string;
    className?: string;
  };
  trustText?: string;
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
}

const Hero115 = ({
  icon = <Cross className=" text-red-800" />,
  heading = "Your Go-To place for daily medications",
  description = "We offer medicines at cheaper rate and from best of companies to ensure good quality. Dont miss out our offers.",
  button = {
    text: "Discover Medicines",
    icon: <Pill className="ml-2 size-4 text-pink-800" />,
    url: "/medicine",
  },
  trustText = "Trusted by 25.000+ Businesses Worldwide",
  imageSrc = "/photo-store.avif",
  imageAlt = "placeholder",
  className,
}: Hero115Props) => {
  return (
    <section className={cn("overflow-hidden py-16", className)}>
      <div className="container mx-auto">
        <div className="flex flex-col gap-5">
          <div className="relative flex flex-col gap-5">
            <div
              style={{
                transform: "translate(-50%, -50%)",
              }}
              className="absolute top-1/2 left-1/2 -z-10 mx-auto size-[800px] rounded-full border [mask-image:linear-gradient(to_top,transparent,transparent,white,white,white,transparent,transparent)] p-16 md:size-[1300px] md:p-32"
            >
              <div className="size-full rounded-full border p-16 md:p-32">
                <div className="size-full rounded-full border"></div>
              </div>
            </div>
            <span className="mx-auto flex size-16 items-center justify-center rounded-full border md:size-20">
              {icon}
            </span>
            <h2 className="mx-auto max-w-5xl text-center text-3xl font-medium text-balance md:text-6xl">
              {heading}
            </h2>
            <p className="mx-auto max-w-3xl text-center text-muted-foreground md:text-lg">
              {description}
            </p>
            <div className="flex flex-col items-center justify-center gap-3 pt-3 pb-12">
              <Button size="lg" asChild>
                <a href={button.url}>
                  {button.text} {button.icon}
                </a>
              </Button>
              {trustText && (
                <div className="text-xs text-muted-foreground">{trustText}</div>
              )}
            </div>
          </div>
          <img
            src={imageSrc}
            alt={imageAlt}
            className="mx-auto h-full max-h-[524px] w-full max-w-5xl rounded-2xl object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export { Hero115 };
