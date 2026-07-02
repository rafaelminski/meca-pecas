import { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  index: number;
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

export default function ProductCard({ product, index }: ProductCardProps) {
  const availableStock = product.stock - product.reservedStock;

  return (
    <div
      className={`glass-card glass-card-hover rounded-2xl overflow-hidden flex flex-col
                  animate-fade-in-up animation-delay-${(index % 4) * 100 + 100}`}
      id={`product-card-${product.id}`}
    >
      {/* Image Placeholder */}
      <div className="relative h-48 bg-gradient-to-br from-navy-600/50 to-navy-700/80 flex items-center justify-center overflow-hidden group">
        {/* Industrial pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 10px,
              rgba(255,255,255,0.03) 10px,
              rgba(255,255,255,0.03) 20px
            )`,
          }}
        />
        {/* Gear icon placeholder */}
        <svg
          className="w-20 h-20 text-navy-400/50 group-hover:text-accent-500/30 transition-colors duration-500 group-hover:rotate-45 transform transition-transform"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={0.8}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
          />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          <span className="badge-orange">{product.partNumber}</span>
        </div>

        {/* Stock Badge */}
        <div className="absolute top-3 right-3">
          {product.isPreOrder ? (
            <span className="badge-preorder">Sob Encomenda</span>
          ) : availableStock > 0 ? (
            <span className="badge-stock">Em Estoque</span>
          ) : (
            <span className="badge bg-red-500/20 text-red-400 border border-red-500/30">
              Indisponível
            </span>
          )}
        </div>

        {/* Brand tag */}
        <div className="absolute bottom-3 right-3">
          <span className="text-xs font-bold text-navy-300/70 uppercase tracking-wider">
            {product.brand}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        {/* Category */}
        <span className="text-accent-500/70 text-xs font-semibold uppercase tracking-widest mb-2">
          {product.category}
        </span>

        {/* Name */}
        <h3 className="text-white font-bold text-base leading-snug mb-2 line-clamp-2">
          {product.name}
        </h3>

        {/* Vehicle */}
        {product.vehicleModel && (
          <p className="text-navy-300 text-xs mb-3 flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5 text-navy-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
            </svg>
            {product.vehicleModel}
          </p>
        )}

        {/* Description */}
        <p className="text-navy-300 text-xs leading-relaxed mb-4 line-clamp-2 flex-1">
          {product.description}
        </p>

        {/* Price + CTA */}
        <div className="mt-auto">
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-accent-400 text-2xl font-black">
              {formatCurrency(product.priceB2C)}
            </span>
            {product.priceB2C > product.priceB2B && (
              <span className="text-navy-400 text-xs font-medium">
                B2B: {formatCurrency(product.priceB2B)}
              </span>
            )}
          </div>

          <button
            className="w-full btn-primary text-sm py-3 flex items-center justify-center gap-2"
            disabled={!product.isPreOrder && availableStock <= 0}
            id={`add-to-cart-${product.id}`}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
            </svg>
            {product.isPreOrder
              ? "Encomendar"
              : availableStock > 0
              ? "Adicionar ao Carrinho"
              : "Indisponível"}
          </button>
        </div>
      </div>
    </div>
  );
}
