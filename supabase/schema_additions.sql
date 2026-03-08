-- supabase/schema_additions.sql

-- 1. ENUMS
CREATE TYPE public.discount_type AS ENUM ('percentage', 'fixed');

-- 2. ADDITIONAL TABLES

-- COUPONS
CREATE TABLE public.coupons (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code TEXT NOT NULL UNIQUE,
    discount_type public.discount_type NOT NULL,
    discount_value DECIMAL(12,2) NOT NULL,
    min_order_amount DECIMAL(12,2) DEFAULT 0,
    max_discount DECIMAL(12,2),
    usage_limit INTEGER,
    used_count INTEGER DEFAULT 0,
    expires_at TIMESTAMPTZ,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- SHIPPING_RULES
CREATE TABLE public.shipping_rules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    min_amount DECIMAL(12,2) NOT NULL,
    max_amount DECIMAL(12,2),
    shipping_fee DECIMAL(12,2) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- TAX_RULES
CREATE TABLE public.tax_rules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    percentage DECIMAL(5,2) NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. RLS ENABLING
ALTER TABLE public.coupons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shipping_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tax_rules ENABLE ROW LEVEL SECURITY;

-- 4. HELPER FUNCTION
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 5. ADVANCED RLS POLICIES (ADMIN)

-- Admin manage all
CREATE POLICY "Admins manage profiles" ON public.profiles FOR ALL USING (public.is_admin());
CREATE POLICY "Admins manage categories" ON public.categories FOR ALL USING (public.is_admin());
CREATE POLICY "Admins manage products" ON public.products FOR ALL USING (public.is_admin());
CREATE POLICY "Admins manage addresses" ON public.addresses FOR ALL USING (public.is_admin());
CREATE POLICY "Admins manage cart_items" ON public.cart_items FOR ALL USING (public.is_admin());
CREATE POLICY "Admins manage orders" ON public.orders FOR ALL USING (public.is_admin());
CREATE POLICY "Admins manage order_items" ON public.order_items FOR ALL USING (public.is_admin());
CREATE POLICY "Admins manage coupons" ON public.coupons FOR ALL USING (public.is_admin());
CREATE POLICY "Admins manage shipping_rules" ON public.shipping_rules FOR ALL USING (public.is_admin());
CREATE POLICY "Admins manage tax_rules" ON public.tax_rules FOR ALL USING (public.is_admin());

-- Public/Auth read for additions
CREATE POLICY "Public read shipping_rules" ON public.shipping_rules FOR SELECT USING (true);
CREATE POLICY "Public read tax_rules" ON public.tax_rules FOR SELECT USING (true);
CREATE POLICY "Authenticated users read active coupons" ON public.coupons FOR SELECT USING (auth.role() = 'authenticated' AND is_active = true);

-- 6. ADDITIONAL INDEXES
CREATE INDEX idx_coupons_code ON public.coupons(code);
CREATE INDEX idx_coupons_active ON public.coupons(is_active);
CREATE INDEX idx_shipping_rules_min ON public.shipping_rules(min_amount);
CREATE INDEX idx_tax_rules_active ON public.tax_rules(is_active);
