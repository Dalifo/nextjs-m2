type ShopTemplateProps = {
  children: React.ReactNode;
};

export default function ShopTemplate({ children }: ShopTemplateProps) {
  return <div className="shop-fade-in">{children}</div>;
}
