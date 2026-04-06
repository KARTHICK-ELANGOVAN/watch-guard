import { useMemo, useState } from "react";
import {
  CheckCheck,
  ChevronLeft,
  Cloud,
  Fingerprint,
  Flame,
  Globe,
  Minus,
  PackageCheck,
  Plus,
  Shield,
  ShieldCheck,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { EmptyState } from "@/components/common/EmptyState";
import { ErrorState } from "@/components/common/ErrorState";
import { SectionCard } from "@/components/common/SectionCard";
import { ProductCard } from "@/components/purchase/ProductCard";
import { ProductCategoryTabs } from "@/components/purchase/ProductCategoryTabs";
import { ProgressSteps } from "@/components/purchase/ProgressSteps";
import { Button } from "@/components/ui/button";
import type { Product } from "@/data/catalog";
import { currentCustomer } from "@/data/portal";
import { useAppSelector } from "@/hooks/useAppSelector";
import { usePageHeader } from "@/hooks/usePageHeader";
import { routePaths } from "@/routes/paths";
import { formatCurrencyCompact } from "@/utils/format";

const categoryIcons = {
  "network-security": Shield,
  endpoint: ShieldCheck,
  identity: Fingerprint,
  cloud: Cloud,
};

const productIcons = {
  flame: Flame,
  shield: Shield,
  globe: Globe,
  fingerprint: Fingerprint,
  cloud: Cloud,
};

const purchaseSteps = [
  { id: 1, label: "Step 1", caption: "Browse" },
  { id: 2, label: "Step 2", caption: "Configure" },
  { id: 3, label: "Step 3", caption: "Review Cart" },
  { id: 4, label: "Step 4", caption: "Place Order" },
  { id: 5, label: "Step 5", caption: "Confirmation" },
];

const termOptions = [
  { label: "1 Year", discount: " " },
  { label: "2 Years", discount: "Save 5%" },
  { label: "3 Years", discount: "Save 10%" },
];

const addOnOptions = ["Priority Support", "Advanced Analytics", "Custom Training"];

export function NewPurchasePage() {
  const navigate = useNavigate();
  const { categories, products, status, error } = useAppSelector(
    (state) => state.catalog,
  );

  const [step, setStep] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState("network-security");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedTerm, setSelectedTerm] = useState("1 Year");
  const [quantity, setQuantity] = useState(1);
  const [billingCycle, setBillingCycle] = useState("Annual Upfront");
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [promoCode, setPromoCode] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [autoRenew, setAutoRenew] = useState(true);

  usePageHeader(useMemo(() => ({ actions: undefined }), []));

  const visibleProducts = products.filter(
    (product) => product.categoryId === selectedCategory,
  );

  const productPrice = selectedProduct?.price ?? 0;
  const subtotal = productPrice * quantity;
  const tax = Number((subtotal * 0.08).toFixed(2));
  const total = Number((subtotal + tax).toFixed(2));

  const toggleAddOn = (name: string) => {
    setSelectedAddOns((current) =>
      current.includes(name)
        ? current.filter((item) => item !== name)
        : [...current, name],
    );
  };

  const handleConfigure = (product: Product) => {
    setSelectedProduct(product);
    setQuantity(1);
    setSelectedTerm("1 Year");
    setSelectedAddOns([]);
    setPromoCode("");
    setAgreeTerms(false);
    setAutoRenew(true);
    setStep(2);
  };

  const renderBrowse = () => (
    <SectionCard title="Browse Products">
      <div className="space-y-6">
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Select Customer
          </label>
          <select className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-sky-300 focus:ring-4 focus:ring-sky-100">
            <option>{currentCustomer}</option>
          </select>
        </div>

        <ProductCategoryTabs
          items={categories.map((category) => ({
            ...category,
            icon: categoryIcons[category.id as keyof typeof categoryIcons],
          }))}
          activeId={selectedCategory}
          onSelect={setSelectedCategory}
        />

        {status === "succeeded" && visibleProducts.length > 0 ? (
          <div className="grid gap-5 xl:grid-cols-3">
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                icon={productIcons[product.iconKey]}
                onConfigure={handleConfigure}
              />
            ))}
          </div>
        ) : status === "succeeded" ? (
          <EmptyState
            title="No products found"
            description="Try another category to explore additional WatchGuard offerings."
          />
        ) : null}
      </div>
    </SectionCard>
  );

  const renderConfigure = () =>
    selectedProduct && (
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.5fr)_280px]">
        <SectionCard>
          <button
            type="button"
            onClick={() => setStep(1)}
            className="inline-flex items-center gap-2 text-sm font-medium text-sky-600"
          >
            <ChevronLeft size={16} />
            Back to Products
          </button>
          <h2 className="mt-4 text-[2rem] font-semibold tracking-tight text-slate-900">
            {selectedProduct.name}
          </h2>

          <div className="mt-6">
            <p className="mb-3 text-sm font-semibold text-slate-700">Term Length</p>
            <div className="grid gap-3 md:grid-cols-3">
              {termOptions.map((option) => (
                <button
                  key={option.label}
                  type="button"
                  onClick={() => setSelectedTerm(option.label)}
                  className={`rounded-2xl border px-4 py-5 text-center ${
                    selectedTerm === option.label
                      ? "border-rose-500 bg-rose-50"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <p className="font-semibold text-slate-800">{option.label}</p>
                  <p className="mt-1 text-xs text-slate-400">{option.discount}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <p className="mb-3 text-sm font-semibold text-slate-700">
              Number of Licenses/Seats
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-700"
              >
                <Minus size={18} />
              </button>
              <div className="flex-1 rounded-2xl border border-slate-200 px-4 py-3 text-center font-semibold text-slate-800">
                {quantity}
              </div>
              <button
                type="button"
                onClick={() => setQuantity((current) => current + 1)}
                className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-700"
              >
                <Plus size={18} />
              </button>
            </div>
          </div>

          <div className="mt-6">
            <p className="mb-3 text-sm font-semibold text-slate-700">Billing Cycle</p>
            <select
              value={billingCycle}
              onChange={(event) => setBillingCycle(event.target.value)}
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none focus:border-sky-300 focus:ring-4 focus:ring-sky-100"
            >
              <option>Annual Upfront</option>
              <option>Monthly</option>
            </select>
          </div>

          <div className="mt-6">
            <p className="mb-3 text-sm font-semibold text-slate-700">Add-ons (Optional)</p>
            <div className="space-y-3">
              {addOnOptions.map((addOn) => (
                <label
                  key={addOn}
                  className="flex items-center gap-3 rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-700"
                >
                  <input
                    type="checkbox"
                    checked={selectedAddOns.includes(addOn)}
                    onChange={() => toggleAddOn(addOn)}
                  />
                  {addOn}
                </label>
              ))}
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Price Summary">
          <div className="space-y-3 text-sm text-slate-500">
            <div className="flex items-center justify-between">
              <span>Unit Price</span>
              <span className="font-semibold text-slate-900">
                {formatCurrencyCompact(productPrice)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>Quantity</span>
              <span className="font-semibold text-slate-900">{quantity} licenses</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Term</span>
              <span className="font-semibold text-slate-900">{selectedTerm}</span>
            </div>
          </div>
          <div className="mt-6 border-t border-slate-100 pt-5">
            <div className="flex items-center justify-between">
              <span className="text-lg font-semibold text-slate-900">Total</span>
              <span className="text-4xl font-semibold text-[#d90b0b]">
                {formatCurrencyCompact(subtotal)}
              </span>
            </div>
          </div>
          <Button
            className="mt-6 h-12 w-full rounded-2xl bg-[#f5821f] text-white hover:bg-[#df741a]"
            onClick={() => setStep(3)}
          >
            Add to Cart
          </Button>
        </SectionCard>
      </div>
    );

  const renderReviewCart = () =>
    selectedProduct && (
      <SectionCard title="Review Cart">
        <div className="space-y-5">
          <div className="rounded-2xl border border-slate-200 px-4 py-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-semibold text-slate-900">{selectedProduct.name}</p>
                <p className="mt-1 text-sm text-slate-500">
                  {selectedTerm} | {quantity} licenses | {billingCycle}
                </p>
              </div>
              <p className="text-lg font-semibold text-slate-900">
                {formatCurrencyCompact(subtotal)}
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <input
              value={promoCode}
              onChange={(event) => setPromoCode(event.target.value)}
              placeholder="Enter promo code"
              className="h-12 flex-1 rounded-2xl border border-slate-200 px-4 text-sm outline-none focus:border-sky-300 focus:ring-4 focus:ring-sky-100"
            />
            <button
              type="button"
              className="rounded-2xl bg-slate-200 px-5 text-sm font-semibold text-slate-700"
            >
              Apply
            </button>
          </div>

          <div className="space-y-2 text-sm text-slate-500">
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span>{formatCurrencyCompact(subtotal)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Tax (estimated)</span>
              <span>{formatCurrencyCompact(tax)}</span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-slate-100 pt-4">
            <span className="text-2xl font-semibold text-slate-900">Total Due</span>
            <span className="text-2xl font-semibold text-slate-900">
              {formatCurrencyCompact(total)}
            </span>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              variant="outline"
              className="h-12 rounded-2xl px-5"
              onClick={() => setStep(1)}
            >
              ← Continue Shopping
            </Button>
            <Button
              className="h-12 flex-1 rounded-2xl bg-[#f5821f] text-white hover:bg-[#df741a]"
              onClick={() => setStep(4)}
            >
              Proceed to Review →
            </Button>
          </div>
        </div>
      </SectionCard>
    );

  const renderPlaceOrder = () =>
    selectedProduct && (
      <SectionCard title="Review Order Summary">
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 px-4 py-4">
              <p className="font-semibold text-slate-900">Billing Details</p>
              <div className="mt-3 space-y-1 text-sm text-slate-500">
                <p>Acme IT Solutions</p>
                <p>john.smith@acmeit.com</p>
                <p>Payment: Credit Card ****4242</p>
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 px-4 py-4">
              <p className="font-semibold text-slate-900">Order Summary</p>
              <div className="mt-3 space-y-1 text-sm text-slate-500">
                <p>1 product(s)</p>
                <p>Total: {formatCurrencyCompact(total)}</p>
                <p className="text-emerald-600">Estimated delivery: Immediate</p>
              </div>
            </div>
          </div>

          <label className="flex items-center gap-3 rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={agreeTerms}
              onChange={(event) => setAgreeTerms(event.target.checked)}
            />
            I agree to the Terms & Conditions
          </label>

          <label className="flex items-center gap-3 rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={autoRenew}
              onChange={(event) => setAutoRenew(event.target.checked)}
            />
            Enable Auto-Renew for these subscriptions
          </label>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              variant="outline"
              className="h-12 rounded-2xl px-5"
              onClick={() => setStep(3)}
            >
              ← Back
            </Button>
            <Button
              className="h-12 flex-1 rounded-2xl bg-[#f5821f] text-white hover:bg-[#df741a]"
              onClick={() => setStep(5)}
              disabled={!agreeTerms}
            >
              Place Order →
            </Button>
          </div>
        </div>
      </SectionCard>
    );

  const renderConfirmation = () => (
    <SectionCard>
      <div className="py-8 text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500 text-white">
          <CheckCheck size={34} />
        </div>
        <h2 className="mt-8 text-4xl font-semibold tracking-tight text-slate-900">
          Order Placed Successfully!
        </h2>
        <p className="mt-4 text-sm text-slate-500">
          Order Number: <span className="font-semibold text-slate-700">WG-70326155</span>
        </p>
        <p className="mt-2 text-sm text-slate-500">
          A confirmation email has been sent to your registered email address.
        </p>

        <p className="mt-10 text-lg font-semibold text-slate-900">What's Next?</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl bg-slate-50 px-4 py-6">
            <PackageCheck className="mx-auto text-emerald-500" size={24} />
            <p className="mt-3 font-semibold text-slate-900">Account Provisioned</p>
            <p className="mt-1 text-sm text-slate-500">Your services are being set up</p>
          </div>
          <div className="rounded-2xl bg-slate-50 px-4 py-6">
            <Globe className="mx-auto text-sky-500" size={24} />
            <p className="mt-3 font-semibold text-slate-900">Onboarding Resources</p>
            <p className="mt-1 text-sm text-slate-500">Check your email for guides</p>
          </div>
          <div className="rounded-2xl bg-slate-50 px-4 py-6">
            <ShieldCheck className="mx-auto text-amber-500" size={24} />
            <p className="mt-3 font-semibold text-slate-900">Renewal Reminders</p>
            <p className="mt-1 text-sm text-slate-500">We'll notify you in advance</p>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button variant="outline" className="h-12 rounded-2xl px-6">
            Download Invoice
          </Button>
          <Button
            className="h-12 rounded-2xl bg-[#d90b0b] px-6 text-white hover:bg-[#bf0909]"
            onClick={() => navigate(routePaths.dashboard)}
          >
            Go to Dashboard
          </Button>
        </div>
      </div>
    </SectionCard>
  );

  return (
    <div className="space-y-6 page-enter">
      <ProgressSteps items={purchaseSteps} activeStep={step} />

      {status === "failed" && error && <ErrorState message={error} />}

      {step === 1 && renderBrowse()}
      {step === 2 && renderConfigure()}
      {step === 3 && renderReviewCart()}
      {step === 4 && renderPlaceOrder()}
      {step === 5 && renderConfirmation()}
    </div>
  );
}
