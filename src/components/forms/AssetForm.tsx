import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import type { Asset } from "../../types";
import { Button } from "../ui/Button";

const assetSchema = z.object({
  assetTag: z.string().min(3),
  assetName: z.string().min(3),
  category: z.string().min(1),
  status: z.string().min(1),
  department: z.string().min(1),
  location: z.string().min(1),
  purchaseCost: z.coerce.number().positive(),
});

export type AssetFormValues = z.infer<typeof assetSchema>;

export function AssetForm({ defaultValues, onSubmit }: { defaultValues?: Partial<Asset>; onSubmit: (values: AssetFormValues) => void }) {
  const { register, handleSubmit, formState: { errors } } = useForm<AssetFormValues>({
    resolver: zodResolver(assetSchema),
    defaultValues: {
      assetTag: defaultValues?.assetTag ?? "",
      assetName: defaultValues?.assetName ?? "",
      category: defaultValues?.category ?? "Laptop",
      status: defaultValues?.status ?? "Available",
      department: defaultValues?.department ?? "Information Technology",
      location: defaultValues?.location ?? "Civic HQ",
      purchaseCost: defaultValues?.purchaseCost ?? 1200,
    },
  });
  const field = "h-10 rounded-lg border border-slate-200 bg-white/80 px-3 text-sm outline-none focus:ring-2 focus:ring-teal-500 dark:border-white/10 dark:bg-white/10";

  return (
    <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-3 md:grid-cols-2">
        <label className="grid gap-1 text-sm font-semibold">Asset tag<input className={field} {...register("assetTag")} />{errors.assetTag ? <span className="text-xs text-rose-600">{errors.assetTag.message}</span> : null}</label>
        <label className="grid gap-1 text-sm font-semibold">Asset name<input className={field} {...register("assetName")} /></label>
        <label className="grid gap-1 text-sm font-semibold">Category<select className={field} {...register("category")}><option>Laptop</option><option>Desktop</option><option>Monitor</option><option>Phone</option><option>Tablet</option><option>Printer</option><option>Server</option><option>Network Device</option><option>Accessory</option><option>Other</option></select></label>
        <label className="grid gap-1 text-sm font-semibold">Status<select className={field} {...register("status")}><option>Available</option><option>Assigned</option><option>In Maintenance</option><option>Retired</option><option>Lost</option><option>Damaged</option></select></label>
        <label className="grid gap-1 text-sm font-semibold">Department<input className={field} {...register("department")} /></label>
        <label className="grid gap-1 text-sm font-semibold">Location<input className={field} {...register("location")} /></label>
        <label className="grid gap-1 text-sm font-semibold">Purchase cost<input className={field} type="number" {...register("purchaseCost")} /></label>
      </div>
      <Button type="submit" className="w-fit">Save asset</Button>
    </form>
  );
}
