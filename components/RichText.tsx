import {
  documentToReactComponents,
  type Options,
} from "@contentful/rich-text-react-renderer";
import { BLOCKS, INLINES, type Document } from "@contentful/rich-text-types";
import Link from "next/link";
import { cn } from "@/lib/utils";

const options: Options = {
  renderNode: {
    [BLOCKS.PARAGRAPH]: (_n, children) => (
      <p className="mb-4 leading-relaxed text-slate-600 dark:text-slate-300">{children}</p>
    ),
    [BLOCKS.HEADING_2]: (_n, children) => (
      <h2 className="mb-4 mt-8 font-heading text-2xl font-bold text-brand-900 dark:text-slate-100">
        {children}
      </h2>
    ),
    [BLOCKS.HEADING_3]: (_n, children) => (
      <h3 className="mb-3 mt-6 font-heading text-xl font-bold text-brand-800 dark:text-slate-200">
        {children}
      </h3>
    ),
    [BLOCKS.UL_LIST]: (_n, children) => (
      <ul className="mb-4 list-disc space-y-1 pl-6 text-slate-600 dark:text-slate-300">{children}</ul>
    ),
    [BLOCKS.OL_LIST]: (_n, children) => (
      <ol className="mb-4 list-decimal space-y-1 pl-6 text-slate-600 dark:text-slate-300">
        {children}
      </ol>
    ),
    [INLINES.HYPERLINK]: (node, children) => {
      const href = (node.data as { uri?: string }).uri ?? "#";
      const external = /^https?:\/\//.test(href);
      return (
        <Link
          href={href}
          className="font-medium text-brand-700 dark:text-brand-300 underline underline-offset-2 hover:text-brand-500"
          {...(external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        >
          {children}
        </Link>
      );
    },
  },
};

export default function RichText({
  document,
  className,
}: {
  document: Document | null | undefined;
  className?: string;
}) {
  if (!document) return null;
  return (
    <div className={cn("text-lg", className)}>
      {documentToReactComponents(document, options)}
    </div>
  );
}
