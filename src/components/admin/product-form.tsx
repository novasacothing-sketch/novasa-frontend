import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight, ExternalLink, Star, Trash2 } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { LazyImage } from "@/components/ui/lazy-image";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { apiFetch, apiUploadForm, type ApiProduct } from "@/lib/api";
import { getAdminToken } from "@/lib/admin-auth";
import {
  PRODUCT_BADGES,
  adminCategoryOptions,
  type ProductFormState,
  formToApiBody,
} from "@/lib/admin-product-form";
import { categoryToSlug } from "@/lib/product-categories";
import { isCloudinaryUrl } from "@/lib/product-images";
import { toast } from "sonner";

type ProductFormProps = {
  mode: "create" | "edit";
  productId?: string;
  product?: ApiProduct | null;
  form: ProductFormState;
  onFormChange: (form: ProductFormState) => void;
  onSaved?: (product: ApiProduct) => void;
};

export function ProductForm({
  mode,
  productId,
  product,
  form,
  onFormChange,
  onSaved,
}: ProductFormProps) {
  const token = getAdminToken();
  const qc = useQueryClient();

  const saveMutation = useMutation({
    mutationFn: async () => {
      const body = formToApiBody(form);
      if (mode === "edit" && productId) {
        return apiFetch<{ product: ApiProduct }>(`/admin/products/${productId}`, {
          method: "PUT",
          body: JSON.stringify(body),
          token,
        });
      }
      return apiFetch<{ product: ApiProduct }>("/admin/products", {
        method: "POST",
        body: JSON.stringify(body),
        token,
      });
    },
    onSuccess: async (res) => {
      toast.success(mode === "edit" ? "Product updated" : "Product created");
      await Promise.all([
        qc.invalidateQueries({ queryKey: ["admin", "products"] }),
        qc.invalidateQueries({ queryKey: ["public", "products"] }),
        productId
          ? qc.invalidateQueries({ queryKey: ["admin", "product", productId] })
          : Promise.resolve(),
      ]);
      if (res.product) onSaved?.(res.product);
    },
    onError: (e: Error) => toast.error(e.message),
  });

  async function uploadImages(files: FileList | null) {
    if (!productId || !files?.length) return;
    const fd = new FormData();
    Array.from(files).forEach((f) => fd.append("images", f));
    await apiUploadForm<{ product: ApiProduct }>(`/admin/products/${productId}/images`, fd, { token });
    toast.success("Uploaded to Cloudinary");
    qc.invalidateQueries({ queryKey: ["admin", "products"] });
    qc.invalidateQueries({ queryKey: ["admin", "product", productId] });
    qc.invalidateQueries({ queryKey: ["public", "products"] });
  }

  async function removeImage(index: number) {
    if (!productId) return;
    await apiFetch(`/admin/products/${productId}/images/${index}`, { method: "DELETE", token });
    toast.success("Image removed");
    qc.invalidateQueries({ queryKey: ["admin", "products"] });
    qc.invalidateQueries({ queryKey: ["admin", "product", productId] });
    qc.invalidateQueries({ queryKey: ["public", "products"] });
  }

  async function saveImageOrder(reordered: string[]) {
    if (!productId || !reordered.length) return;
    const cover = reordered[0];
    await apiFetch(`/admin/products/${productId}/images`, {
      method: "PUT",
      body: JSON.stringify({
        images: reordered,
        image: cover,
        altImage: reordered[1] || cover,
      }),
      token,
    });
    qc.invalidateQueries({ queryKey: ["admin", "products"] });
    qc.invalidateQueries({ queryKey: ["admin", "product", productId] });
    qc.invalidateQueries({ queryKey: ["public", "products"] });
  }

  async function setCover(url: string, images: string[]) {
    const rest = images.filter((u) => u !== url);
    await saveImageOrder([url, ...rest]);
    toast.success("Primary image updated (position 1)");
  }

  async function moveImage(index: number, direction: -1 | 1, images: string[]) {
    const next = index + direction;
    if (next < 0 || next >= images.length) return;
    const copy = [...images];
    [copy[index], copy[next]] = [copy[next], copy[index]];
    await saveImageOrder(copy);
    toast.success(`Image moved to position ${next + 1}`);
  }

  const gallery = (product?.images?.length ? product.images : [product?.image]).filter(Boolean) as string[];

  return (
    <div className="space-y-6">
      {/* Help Banner */}
      {mode === "create" && (
        <div className="p-3 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-lg flex gap-3">
          <div className="text-lg">📝</div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-amber-900 dark:text-amber-100">Creating a New Product?</p>
            <p className="text-xs text-amber-800 dark:text-amber-200 mt-1">
              1️⃣ Fill out product details below • 2️⃣ Click "Create product" • 3️⃣ Upload images on the next page
            </p>
          </div>
        </div>
      )}

      {mode === "edit" && (
        <div className="p-3 bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg flex gap-3">
          <div className="text-lg">✏️</div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-green-900 dark:text-green-100">Editing Product</p>
            <p className="text-xs text-green-800 dark:text-green-200 mt-1">
              Scroll down to "Product Images" section to upload, reorder, or delete images.
            </p>
          </div>
        </div>
      )}

      {/* Basic Info */}
      <div>
        <h3 className="font-display text-lg mb-4">Basic Information</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Name" value={form.name} onChange={(v) => onFormChange({ ...form, name: v })} />
          <Field label="SKU" value={form.sku} onChange={(v) => onFormChange({ ...form, sku: v })} />
          <Field label="Slug" value={form.slug} onChange={(v) => onFormChange({ ...form, slug: v })} />
          <div>
            <Label className="text-xs">Badge</Label>
            <select
              className="mt-1 w-full border border-input bg-background px-3 py-2 text-sm rounded"
              value={form.badge}
              onChange={(e) => onFormChange({ ...form, badge: e.target.value as ProductFormState["badge"] })}
            >
              {PRODUCT_BADGES.map((b) => (
                <option key={b || "none"} value={b}>{b || "None"}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Category */}
      <div className="border-t border-border pt-4">
        <Label className="text-xs font-semibold">Storefront Category</Label>
        <p className="mt-1 text-xs text-muted-foreground">
          Controls shop filters and category deep links (e.g. Hoodies → /shop?category=hoodies).
        </p>
        <select
          className="mt-2 w-full border border-input bg-background px-3 py-2 text-sm rounded"
          value={form.category}
          onChange={(e) => onFormChange({ ...form, category: e.target.value })}
        >
          {adminCategoryOptions(form.category).map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <p className="mt-1.5 text-xs text-muted-foreground">
          🔗 Shop link: /shop?category={categoryToSlug(form.category || "Tees")}
        </p>
      </div>

      {/* Pricing */}
      <div className="border-t border-border pt-4">
        <h3 className="font-display text-lg mb-4">Pricing</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Price (₹)"
            value={form.price}
            onChange={(v) => onFormChange({ ...form, price: v })}
            type="number"
          />
          <Field
            label="MRP (₹, optional)"
            value={form.mrp}
            onChange={(v) => onFormChange({ ...form, mrp: v })}
            type="number"
          />
        </div>
      </div>

      {/* Description */}
      <div className="border-t border-border pt-4">
        <Label className="text-xs font-semibold">Description</Label>
        <Textarea
          className="mt-2"
          placeholder="Enter product description..."
          value={form.description}
          onChange={(e) => onFormChange({ ...form, description: e.target.value })}
        />
      </div>

      {/* Status Toggles */}
      <div className="border-t border-border pt-4">
        <h3 className="font-display text-lg mb-4">Status</h3>
        <div className="space-y-3">
          <Toggle
            label="Published"
            checked={form.published}
            onCheckedChange={(v) => onFormChange({ ...form, published: v })}
          />
          <Toggle
            label="In stock"
            checked={form.inStock}
            onCheckedChange={(v) => onFormChange({ ...form, inStock: v })}
          />
          <Toggle
            label="Featured"
            checked={form.featured}
            onCheckedChange={(v) => onFormChange({ ...form, featured: v })}
          />
        </div>
      </div>

      {mode === "edit" && productId && product && (
        <div className="border-t border-border pt-6">
          <h3 className="font-display text-lg mb-2">Product Images ({gallery.length})</h3>
          <p className="text-xs text-muted-foreground mb-4">
            Image <strong>#1</strong> appears as the shop thumbnail. Use controls below to reorder or remove images.
          </p>

          {/* Gallery Grid - Responsive */}
          <div className="mb-6 grid gap-3 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {gallery.map((src, i) => (
              <div key={`${src}-${i}`} className="group relative bg-muted border border-border rounded-lg overflow-hidden">
                {/* Image Preview */}
                <div className="relative aspect-square bg-muted">
                  <LazyImage src={src} alt="" optimizeWidth={224} className="w-full h-full object-cover" />

                  {/* Position Badge */}
                  <span className="absolute left-1 top-1 z-10 rounded bg-black/60 px-1.5 py-0.5 text-xs font-semibold text-white">
                    #{i + 1}
                  </span>

                  {/* Primary Badge */}
                  {i === 0 && (
                    <span className="absolute right-1 top-1 bg-primary px-1.5 py-0.5 text-xs font-semibold text-primary-foreground rounded">
                      PRIMARY
                    </span>
                  )}

                  {/* Invalid Cloudinary Badge */}
                  {!isCloudinaryUrl(src) && (
                    <span className="absolute inset-0 flex items-center justify-center bg-destructive/80 text-xs text-white font-semibold">
                      ⚠️ Invalid URL
                    </span>
                  )}

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <a
                      href={src}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-white p-1.5 rounded hover:bg-gray-100"
                      title="Open in Cloudinary"
                    >
                      <ExternalLink className="size-4 text-black" />
                    </a>
                  </div>
                </div>

                {/* Controls - Responsive */}
                <div className="border-t border-border bg-background p-1.5 flex gap-0.5 flex-wrap">
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    className="h-7 px-1.5 flex-1 text-xs"
                    disabled={i === 0}
                    title="Move left"
                    onClick={() => moveImage(i, -1, gallery).catch((e) => toast.error(e.message))}
                  >
                    <ChevronLeft className="size-3" />
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    className="h-7 px-1.5 flex-1 text-xs"
                    disabled={i === gallery.length - 1}
                    title="Move right"
                    onClick={() => moveImage(i, 1, gallery).catch((e) => toast.error(e.message))}
                  >
                    <ChevronRight className="size-3" />
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    className="h-7 px-1.5 col-span-2 text-xs"
                    disabled={i === 0}
                    title="Set as primary"
                    onClick={() => setCover(src, gallery).catch((e) => toast.error(e.message))}
                  >
                    <Star className="size-3 mr-0.5" /> Set #1
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    className="h-7 px-1.5 text-destructive col-span-2"
                    title="Delete image"
                    onClick={() => removeImage(i).catch((e) => toast.error(e.message))}
                  >
                    <Trash2 className="size-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* File Upload */}
          <div className="bg-muted/50 border-2 border-dashed border-border rounded-lg p-4 sm:p-6">
            <Label className="text-xs font-semibold block mb-2">📸 Upload New Images</Label>
            <p className="text-xs text-muted-foreground mb-3">Select one or multiple images to upload to Cloudinary</p>
            <Input
              type="file"
              accept="image/*"
              multiple
              className="text-xs"
              onChange={(e) => uploadImages(e.target.files).catch((err) => toast.error(err.message))}
            />
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-2 border-t border-border pt-6">
        <Button
          onClick={() => saveMutation.mutate()}
          disabled={saveMutation.isPending}
          size="lg"
        >
          {mode === "edit" ? "💾 Save changes" : "✨ Create product"}
        </Button>
        <Button variant="outline" asChild>
          <Link to="/admin/products">Back to list</Link>
        </Button>
      </div>

      {mode === "create" && (
        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950/30 border-2 border-blue-200 dark:border-blue-800 rounded-lg">
          <h4 className="font-semibold text-sm text-blue-900 dark:text-blue-100 mb-2">📸 Workflow: How to Add Product Images</h4>
          <ol className="text-xs text-blue-800 dark:text-blue-200 space-y-1.5">
            <li><strong>Step 1:</strong> Fill in product details above (Name, Price, Category, etc)</li>
            <li><strong>Step 2:</strong> Click "✨ Create product" button</li>
            <li><strong>Step 3:</strong> You’ll be taken to the edit page</li>
            <li><strong>Step 4:</strong> Scroll down to "Product Images" section</li>
            <li><strong>Step 5:</strong> Click the file input area and select images</li>
            <li><strong>Step 6:</strong> Images upload to Cloudinary automatically</li>
            <li><strong>Step 7:</strong> Reorder images by position (image #1 is the cover)</li>
            <li><strong>Step 8:</strong> Click "💾 Save changes" when done</li>
          </ol>
          <p className="text-xs text-blue-700 dark:text-blue-300 mt-3 pt-3 border-t border-blue-200 dark:border-blue-800">
            💡 <strong>Tip:</strong> Make sure your best product photo is first (position #1) - that’s what customers see!
          </p>
        </div>
      )}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <div>
      <Label className="text-xs">{label}</Label>
      <Input
        className="mt-1"
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={!label.includes("optional") && label !== "Slug"}
      />
    </div>
  );
}

function Toggle({
  label,
  checked,
  onCheckedChange,
}: {
  label: string;
  checked: boolean;
  onCheckedChange: (v: boolean) => void;
}) {
  return (
    <label className="flex items-center gap-2 text-sm">
      <Switch checked={checked} onCheckedChange={onCheckedChange} />
      {label}
    </label>
  );
}
