"use client";

import { useEffect, useRef, useState } from "react";
import { useCart } from "@/contexts/CartContext";
import CheckoutSteps from "@/components/checkout/CheckoutSteps";
import Step1CartReview from "@/components/checkout/Step1CartReview";
import Step2ShippingInfo from "@/components/checkout/Step2ShippingInfo";
import Step3OrderReview from "@/components/checkout/Step3OrderReview";
import type { ShippingOption, LimaZone, BottleReturn } from "@/types/checkout";
import type { ShippingInfo } from "@/types/checkout";

export default function Cart() {
  const { items } = useCart();
  const [currentStep, setCurrentStep] = useState(1);
  const [shippingOption, setShippingOption] = useState<ShippingOption | null>(null);
  const [couponCode, setCouponCode] = useState<string | null>(null);
  const [limaZone, setLimaZone] = useState<LimaZone>(null);
  const [bottleReturns, setBottleReturns] = useState<BottleReturn[]>([]);
  const [shippingInfo, setShippingInfo] = useState<ShippingInfo | null>(null);

  // Cada paso abre desde arriba. Al entrar no se toca: /carrito#envio llega a la entrega.
  const pasoAnterior = useRef(currentStep);
  useEffect(() => {
    if (pasoAnterior.current === currentStep) return;
    pasoAnterior.current = currentStep;
    window.scrollTo(0, 0);
  }, [currentStep]);

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] p-8">
        <p className="text-xl text-alma-dorado-claro mb-4">Tu pedido está vacío</p>
        <a
          href="/#pedir"
          className="px-6 py-3 boton-oro rounded-full font-semibold"
        >
          Elige tu botella
        </a>
      </div>
    );
  }

  const handleStep1Next = () => {
    if (shippingOption) {
      setCurrentStep(2);
    }
  };

  const handleStep2Next = () => {
    setCurrentStep(3);
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 space-y-6 pb-32">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl md:text-4xl font-bold text-alma-blanco-hueso font-serif">Tu pedido</h1>
      </div>

      {/* Indicador de pasos */}
      <CheckoutSteps currentStep={currentStep} />

      {/* Contenido según el paso actual */}
      {currentStep === 1 && (
        <Step1CartReview
          shippingOption={shippingOption}
          onShippingChange={setShippingOption}
          couponCode={couponCode}
          onCouponChange={setCouponCode}
          limaZone={limaZone}
          onZoneChange={setLimaZone}
          bottleReturns={bottleReturns}
          onBottleReturnsChange={setBottleReturns}
          onNext={handleStep1Next}
        />
      )}

      {currentStep === 2 && (
        <Step2ShippingInfo
          shippingInfo={shippingInfo}
          onShippingInfoChange={setShippingInfo}
          onBack={handleBack}
          onNext={handleStep2Next}
        />
      )}

      {currentStep === 3 && shippingInfo && shippingOption && (
        <Step3OrderReview
          shippingOption={shippingOption}
          couponCode={couponCode}
          shippingInfo={shippingInfo}
          limaZone={limaZone}
          bottleReturns={bottleReturns}
          onBack={handleBack}
        />
      )}
    </div>
  );
}

