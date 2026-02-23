import {
  CreateProductSchema,
  UpdateOrDeleteProductSchema,
} from "@/lib/schema/product.schema";
import { getErrorMessage } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { z } from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Form, FormField, FormItem, FormLabel, FormMessage } from "../ui/form";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { http } from "@/lib/axios";
import { ROUTES } from "@/lib/constan";
import type { TProducts } from "@/lib/type";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Pencil } from "lucide-react";

type TDialog = {
  value: TProducts;
};

function ProductForm() {
  const navigate = useNavigate();
  const form = useForm<z.infer<typeof CreateProductSchema>>({
    resolver: zodResolver(CreateProductSchema),
    defaultValues: {
      name: "",
      price: "",
    },
    mode: "onChange",
  });

  async function onSubmit(values: z.infer<typeof CreateProductSchema>) {
    try {
      const res = await http.post("/products/create", values);

      console.log(res);

      toast.success(res.data.message);
      navigate(ROUTES.AUTH.PRODUCT.HOME);
      form.reset();
    } catch (err: unknown) {
      toast.error("Gagal: " + getErrorMessage(err));
    }
  }
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-center">Create Product</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Product Name</FormLabel>
                    <Input {...field} />
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="space-y-4">
              <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Price</FormLabel>
                    <Input {...field} type="number" />
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <Button
              type="submit"
              disabled={form.formState.isSubmitting}
              className="w-full"
            >
              {form.formState.isSubmitting ? "Loading..." : "Save"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

function DialogAction({ value }: Readonly<TDialog>) {
  const form = useForm<z.infer<typeof UpdateOrDeleteProductSchema>>({
    resolver: zodResolver(UpdateOrDeleteProductSchema),
    defaultValues: {
      id: value.id,
      name: value.name,
      price: value.price,
    },
    mode: "onChange",
  });

  async function onSubmit(values: z.infer<typeof UpdateOrDeleteProductSchema>) {
    try {
      const res = await http.put("/products/update", values);
      toast.success(res.data.message);
      form.reset();
    } catch (err: unknown) {
      toast.error("Gagal: " + getErrorMessage(err));
    }
  }

  async function onDelete(values: z.infer<typeof UpdateOrDeleteProductSchema>) {
    try {
      const res = await http.put("/products/delete", values);
      toast.success(res.data.message);
      form.reset();
    } catch (err: unknown) {
      toast.error("Gagal: " + getErrorMessage(err));
    }
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="icon" variant="ghost" className="w-full">
          <Pencil className="mr-2 h-4 w-4" />
          Options
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Options Product</DialogTitle>
          <DialogDescription>
            Anda dapat memilih update untuk update data atau delete untuk
            menghapusnya.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Product Name</FormLabel>
                    <Input {...field} />
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="space-y-4">
              <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Price</FormLabel>
                    <Input {...field} type="number" />
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <Button
              type="submit"
              disabled={form.formState.isSubmitting}
              className="w-full"
            >
              {form.formState.isSubmitting ? "Loading..." : "Update"}
            </Button>

            <Button
              type="button"
              variant="destructive"
              onClick={() =>
                onDelete({
                  id: value.id,
                  name: value.name,
                  price: value.price,
                })
              }
              disabled={form.formState.isSubmitting}
              className="w-full"
            >
              {form.formState.isSubmitting ? "Loading..." : "Delete"}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

export { ProductForm, DialogAction };
