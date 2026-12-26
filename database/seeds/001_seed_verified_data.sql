-- =====================================================================
-- K.M BOREWELLS & K.M ENTERPRISES — Verified Seed Data
-- Source of truth: https://bore-well.netlify.app/ and uploaded official assets
-- NO invented prices, awards, testimonials, emails, or social URLs.
-- =====================================================================

-- 1. Product Categories
INSERT INTO product_categories (name, slug, description, display_order) VALUES
  ('Submersible', 'submersible', '4-inch and 6-inch stainless steel borewell submersible pump sets.', 1),
  ('Monoblock', 'monoblock', 'Self-priming monoblock and centrifugal regenerative domestic pumps.', 2),
  ('Openwell & Sewage', 'openwell-sewage', 'Horizontal openwell submersible and IP68 heavy-duty sewage pumps.', 3),
  ('Controllers & Cables', 'controllers-cables', 'Automatic pump controllers and waterproof 3-core submersible flat cables.', 4),
  ('Pipes', 'pipes', 'Heavy-duty threaded UPVC column and slotted casing pipes.', 5),
  ('Solar', 'solar', 'Zero-electricity-bill DC/AC photovoltaic solar water pumping systems.', 6)
ON CONFLICT (slug) DO NOTHING;

-- 2. Verified 17 Products
INSERT INTO products (category_id, slug, name, model_number, series, power_rating, application_summary, summary, image_url, is_spec_sheet, is_featured, display_order)
SELECT c.id, v.slug, v.name, v.model_number, v.series, v.power_rating, v.application_summary, v.summary, v.image_url, v.is_spec_sheet, v.is_featured, v.display_order
FROM (VALUES
  ('submersible', 'cri4r-3e-15', 'C.R.I. GENIE CRI4R-3E/15', 'CRI4R-3E/15', '4" (100mm) Borewell Submersible • Item 619227', '1.5 HP / 1.1 kW', '15 Stage • 1Ø 220V', 'ISI-certified (IS:8034) 100mm wet-type CSCR stainless steel borewell submersible pump set designed for dependable residential water lifting.', '/assets/products/cri4r-3e-15-splash.jpg', TRUE, TRUE, 1),
  ('submersible', 'genie-2n-19', 'C.R.I. GENIE2N/19', 'GENIE2N/19', '4" (100mm) GENIE Submersible Pump Set', '1.5 HP / 1.1 kW', '19 Stage • 1Ø 220V', 'High-head 19-stage stainless steel submersible borewell pump set built for deeper 4-inch residential bores with strong steady output.', '/assets/products/genie-2n-19.jpg', TRUE, TRUE, 2),
  ('submersible', 'genie4r-2n-25', 'C.R.I. GENIE4R-2N/25', 'GENIE4R-2N/25', '4" (100mm) GENIE Submersible Pump Set', '2.0 HP / 1.5 kW', '25 Stage • 1Ø 220V', 'Energy-efficient 2.0 HP 25-stage submersible motor ideal for medium-to-deep domestic and apartment borewell installations.', '/assets/products/genie4r-2n-25.jpg', TRUE, FALSE, 3),
  ('submersible', 'cri4fr-2n-30', 'C.R.I. CRI4FR-2N/30', 'CRI4FR-2N/30', '4" (100mm) Deep Borewell Submersible', '2.0 HP / 1.5 kW', '30 Stage • 1Ø 220V', '30-stage stainless steel borewell submersible delivering high vertical lift performance on single-phase domestic power supply.', '/assets/products/cri4fr-2n-30.jpg', TRUE, FALSE, 4),
  ('submersible', 'cri4r-2n-38s', 'C.R.I. CRI4R-2N/38S', 'CRI4R-2N/38S', '4" (100mm) High-Head Submersible', '3.0 HP / 2.2 kW', '38 Stage • 1Ø 220V', 'Heavy-duty 3.0 HP 38-stage submersible pump engineered for deep residential, villa, and apartment borewells.', '/assets/products/cri4r-2n-38s.jpg', TRUE, FALSE, 5),
  ('submersible', 'sr67-75-25c', 'C.R.I. SR67/7.5/25C', 'SR67/7.5/25C', '6" (150mm) Heavy-Duty 3-Phase Submersible', '7.5 HP / 5.5 kW', '25 Stage • 3Ø 380V', 'High-discharge 6-inch 3-phase submersible pump set designed for deep agricultural farms, industrial units, and commercial water supply.', '/assets/products/sr67-75-25c.jpg', TRUE, TRUE, 6),
  ('monoblock', 'tiny-force-50', 'C.R.I. TINY FORCE 50', 'TINY FORCE 50', 'Centrifugal Regenerative Domestic Pump', '0.5 HP / 0.37 kW', 'Head 23–14m • 1Ø 240V', 'Compact high-efficiency domestic regenerative pump delivering reliable overhead tank filling with low electricity usage.', '/assets/products/tiny-force-50.jpg', TRUE, FALSE, 7),
  ('monoblock', 'selfy-51', 'C.R.I. SELFY 51', 'SELFY 51', 'Regenerative Self-Priming Monoset', '0.5 HP / 0.37 kW', 'Head 20m • 28.0 lpm', 'Trusted self-priming domestic monoset pump ideal for homes, small gardens, and overhead tank lifting from sump or pipeline.', '/assets/products/selfy-51.jpg', TRUE, FALSE, 8),
  ('monoblock', 'royale-100', 'C.R.I. ROYALE 100', 'ROYALE 100', 'Centrifugal Regenerative Self-Priming', '1.0 HP / 0.75 kW', 'Head 26–44m • 1440 lph', 'High-head 1.0 HP self-priming domestic monoblock built for multi-storey residential water transfer and pressure delivery.', '/assets/products/royale-100.jpg', TRUE, TRUE, 9),
  ('monoblock', 'miki-100', 'C.R.I. MIKI 100', 'MIKI 100', 'Self-Priming Monoblock Pump', '1.0 HP / 0.75 kW', 'Head 6–32m • S1 Duty', 'Continuous-duty S1 self-priming monoblock pump with high discharge up to 3340 LPH for rapid domestic tank filling.', '/assets/products/miki-100.jpg', TRUE, TRUE, 10),
  ('monoblock', 'glad-100', 'C.R.I. GLAD 100', 'GLAD 100', 'Self-Priming Monoblock Pump', '1.0 HP / 0.75 kW', 'Head 6–24m • S1 Duty', 'Rugged brass-head self-priming monoblock delivering smooth continuous water supply for residential homes and light commercial use.', '/assets/products/glad-100.jpg', TRUE, FALSE, 11),
  ('openwell-sewage', 'plano-104', 'C.R.I. PLANO 104', 'PLANO 104', 'Horizontal Openwell Submersible Pumpset', '1.0 HP / 0.75 kW', 'Head 14–24m • 1.80 lps', 'Quiet stainless-steel body horizontal openwell submersible pump — zero priming needed, ideal for sumps, tanks, and open wells.', '/assets/products/plano-104.jpg', TRUE, TRUE, 12),
  ('openwell-sewage', 'slc-3d-07ds-115f', 'C.R.I. SLC-3D-07DS-115F', 'SLC-3D-07DS-115F', 'SL Series Heavy-Duty Sewage Pump', '1.0 HP / 0.75 kW', 'IP68 • 50mm Outlet', 'IP68 submersible sewage and dewatering pump equipped with float switch for automatic basement, sump, and drainage water removal.', '/assets/products/slc-3d-07ds-115f.jpg', TRUE, FALSE, 13),
  ('controllers-cables', 'cph-15', 'C.R.I. CPH-15 Pump Controller', 'CPH-15', 'Automatic Pump Controller (IP65)', 'Max 1.5 kW (2.0 HP)', 'Max 10 bar • 1" (25mm)', 'Smart automatic pressure controller with dry-run protection and auto restart — converts standard pumps into automatic pressure systems.', '/assets/products/cph-15-controller.jpg', TRUE, TRUE, 14),
  ('controllers-cables', 'sub-flat-cable', 'C.R.I. 3-Core Submersible Flat Cables', 'Standard Sizes', 'Waterproof Electrolytic Copper', '1.5 – 10+ sq.mm', 'Submersible Wiring', 'Heavy-insulated blue PVC waterproof flat cables crafted with pure electrolytic copper for minimal voltage drop deep inside borewells.', '/assets/products/pipes-cables.jpg', FALSE, FALSE, 15),
  ('pipes', 'upvc-column', 'UPVC Column & Casing Pipes', '1.25" – 7" Series', 'Heavy-Duty Borewell Pipe Range', '1.25" – 7" Sizes', 'Borewell Drop & Casing', 'Corrosion-proof, high-tensile threaded UPVC column and slotted casing pipes designed to safely support heavy deep-bore submersible pumps.', '/assets/products/pipes-cables.jpg', FALSE, FALSE, 16),
  ('solar', 'solar-pump-sys', 'C.R.I. Solar Water Pumping System', 'DC/AC Photovoltaic', 'DC / AC Photovoltaic Submersible', '1.0 – 10 HP', 'Agriculture & Off-Grid', 'Zero-electricity-bill solar borewell pumping packages combining high-efficiency solar panels, MPPT controller, and C.R.I. submersible pump.', '/assets/products/solar-pump.jpg', FALSE, TRUE, 17)
) AS v(cat_slug, slug, name, model_number, series, power_rating, application_summary, summary, image_url, is_spec_sheet, is_featured, display_order)
JOIN product_categories c ON c.slug = v.cat_slug
ON CONFLICT (slug) DO NOTHING;

-- 3. Product Specifications (idempotent via delete+insert per seeded slug)
DELETE FROM product_specifications
WHERE product_id IN (SELECT id FROM products WHERE slug IN (
  'cri4r-3e-15','genie-2n-19','genie4r-2n-25','cri4fr-2n-30','cri4r-2n-38s','sr67-75-25c',
  'tiny-force-50','selfy-51','royale-100','miki-100','glad-100','plano-104',
  'slc-3d-07ds-115f','cph-15','sub-flat-cable','upvc-column','solar-pump-sys'
));

INSERT INTO product_specifications (product_id, spec_label, spec_value, display_order)
SELECT p.id, s.spec_label, s.spec_value, s.ord
FROM (VALUES
  ('cri4r-3e-15', 'Model', 'CRI4R-3E/15 (Item Code: 619227)', 1),
  ('cri4r-3e-15', 'Power Rating', '1.5 HP / 1.1 kW (1Ph, 220V, 50Hz)', 2),
  ('cri4r-3e-15', 'Stages & Bore Size', '15 Stage • 100mm (4") Borewell', 3),
  ('cri4r-3e-15', 'Outlet & Build', '32mm Outlet • Stainless Steel Body', 4),
  ('genie-2n-19', 'Model', 'GENIE2N/19', 1),
  ('genie-2n-19', 'Power Rating', '1.5 HP / 1.1 kW (220V Single Phase, 50Hz)', 2),
  ('genie-2n-19', 'Stages & Bore Size', '19 Stage • 100mm (4") Borewell', 3),
  ('genie-2n-19', 'Outlet & Build', '32mm Outlet • Stainless Steel Body', 4),
  ('genie4r-2n-25', 'Model', 'GENIE4R-2N/25', 1),
  ('genie4r-2n-25', 'Power Rating', '2.0 HP / 1.5 kW (220V Single Phase, 50Hz)', 2),
  ('genie4r-2n-25', 'Stages & Bore Size', '25 Stage • 100mm (4") Borewell', 3),
  ('genie4r-2n-25', 'Outlet & Build', '32mm Outlet • Stainless Steel Body', 4),
  ('cri4fr-2n-30', 'Model', 'CRI4FR-2N/30', 1),
  ('cri4fr-2n-30', 'Power Rating', '2.0 HP / 1.5 kW (220V Single Phase, 50Hz)', 2),
  ('cri4fr-2n-30', 'Stages & Bore Size', '30 Stage • 100mm (4") Borewell', 3),
  ('cri4fr-2n-30', 'Outlet & Build', '32mm Outlet • Stainless Steel Body', 4),
  ('cri4r-2n-38s', 'Model', 'CRI4R-2N/38S', 1),
  ('cri4r-2n-38s', 'Power Rating', '3.0 HP / 2.2 kW (220V Single Phase, 50Hz)', 2),
  ('cri4r-2n-38s', 'Stages & Bore Size', '38 Stage • 100mm (4") Borewell', 3),
  ('cri4r-2n-38s', 'Outlet & Build', '32mm Outlet • Stainless Steel Body', 4),
  ('sr67-75-25c', 'Model', 'SR67/7.5/25C', 1),
  ('sr67-75-25c', 'Power Rating', '7.5 HP / 5.5 kW (380V Three Phase, 50Hz)', 2),
  ('sr67-75-25c', 'Stages & Motor Size', '25 Stage • 150mm (6") Borewell', 3),
  ('sr67-75-25c', 'Outlet & Build', '50mm Outlet • Stainless Steel Body', 4),
  ('tiny-force-50', 'Model', 'TINY FORCE 50', 1),
  ('tiny-force-50', 'Power', '0.5 HP / 0.37 kW (240V Single Phase, 50Hz)', 2),
  ('tiny-force-50', 'Head / Discharge', '23 – 14 m • 576 – 1800 lph', 3),
  ('tiny-force-50', 'Pipe & Speed', '25 × 25 mm • 2800 rpm', 4),
  ('selfy-51', 'Model', 'SELFY 51', 1),
  ('selfy-51', 'Power', '0.5 HP / 0.37 kW (240V Single Phase, 50Hz)', 2),
  ('selfy-51', 'Head / Discharge', '20 m • 28.0 lpm', 3),
  ('selfy-51', 'Pipe & Speed', '25 × 25 mm • 2880 rpm', 4),
  ('royale-100', 'Model', 'ROYALE 100', 1),
  ('royale-100', 'Power', '1.0 HP / 0.75 kW (1 Phase, 240V, 50Hz)', 2),
  ('royale-100', 'Head / Discharge', '26 – 44 m (Rated: 35 m) • 1440 lph', 3),
  ('royale-100', 'Pipe & Speed', '25 × 25 mm • 2725 RPM', 4),
  ('miki-100', 'Model', 'MIKI 100', 1),
  ('miki-100', 'Power', '1.0 HP / 0.75 kW (1 Phase, 220V, 50Hz)', 2),
  ('miki-100', 'Head / Discharge', '6.0 – 32.0 m • 3340 – 1100 LPH', 3),
  ('miki-100', 'Pipe & Speed', '25 × 25 mm • 2800 RPM', 4),
  ('glad-100', 'Model', 'GLAD 100', 1),
  ('glad-100', 'Power', '1.0 HP / 0.75 kW (1 Phase, 220V, 50Hz)', 2),
  ('glad-100', 'Head / Discharge', '6.0 – 24.0 m • 2625 – 705 LPH', 3),
  ('glad-100', 'Pipe & Speed', '25 × 25 mm • 2800 RPM', 4),
  ('plano-104', 'Model', 'PLANO 104', 1),
  ('plano-104', 'Power', '1.0 HP / 0.75 kW (Single Phase, 220V, 50Hz)', 2),
  ('plano-104', 'Head / Discharge', '14 – 24 m (Rated: 20 m) • 1.80 lps', 3),
  ('plano-104', 'Delivery & Speed', '25mm • 2720 RPM (S1 Continuous, 1 Stage)', 4),
  ('slc-3d-07ds-115f', 'Model', 'SLC-3D-07DS-115F', 1),
  ('slc-3d-07ds-115f', 'Power', '1.0 HP / 0.75 kW (1 Phase, 230V, 50Hz)', 2),
  ('slc-3d-07ds-115f', 'Head / Discharge', '2 – 10 m (Max: 12 m) • 20 – 4 m³/h', 3),
  ('slc-3d-07ds-115f', 'Outlet & Protection', '50mm • 2880 RPM • IP68 Submersible', 4),
  ('cph-15', 'Model', 'CPH-15 (Max Current: 10A)', 1),
  ('cph-15', 'Power / Voltage', 'Max 1.5 kW (2.0 HP) • 220 – 240V (50/60 Hz)', 2),
  ('cph-15', 'Pressure & Port', 'Max 10 bar (1 MPa) • Inlet/Outlet 1" (25mm)', 3),
  ('cph-15', 'Protection', 'IP65 • Auto Restart & Dry-Run Protection', 4),
  ('sub-flat-cable', 'Core', 'Multi-strand electrolytic copper', 1),
  ('sub-flat-cable', 'Sheath', 'Oil & water-resistant PVC', 2),
  ('sub-flat-cable', 'Safety', 'High dielectric insulation', 3),
  ('sub-flat-cable', 'Available', 'Cut lengths & full coils', 4),
  ('upvc-column', 'Joints', 'Precision threaded with rubber ring', 1),
  ('upvc-column', 'Strength', 'High axial load capacity', 2),
  ('upvc-column', 'Resistance', 'Rust, scale & chemical free', 3),
  ('upvc-column', 'Usage', 'New bores & pump replacements', 4),
  ('solar-pump-sys', 'Energy', '100% solar daytime irrigation', 1),
  ('solar-pump-sys', 'Controller', 'Smart MPPT dry-run safe', 2),
  ('solar-pump-sys', 'Structure', 'Galvanized steel mounting', 3),
  ('solar-pump-sys', 'Savings', 'Eliminates diesel & EB bills', 4)
) AS s(prod_slug, spec_label, spec_value, ord)
JOIN products p ON p.slug = s.prod_slug;

-- 4. Verified Services (Reference Site + Official Banner)
INSERT INTO services (slug, division, title, subtitle, description, highlights, image_url, is_featured, display_order) VALUES
  ('hydraulic-borewell-drilling', 'K.M Borewells', 'Hydraulic Borewell Drilling (4.5" – 12" DIA)', 'Open Power Rig & Inwell Setting', 'Hydraulic DTH borewell drilling tailored for homes, apartments, commercial sites, industrial units, and agricultural farms across Sriperumbudur and Kanchipuram District.', '["4.5\" & 6.5\" standard bores plus up to 12\" DIA", "Open power rig & inwell setting", "Residential, commercial, industrial & agricultural", "Clean alignment and accurate depth logging"]'::jsonb, '/assets/borewells/hero-rig.jpg', TRUE, 1),
  ('high-pressure-flushing', 'K.M Borewells', 'High-Pressure Air-Compressor Flushing', 'Borewell Cleaning & Yield Revival', 'Concentrated high-pressure air-compressor flushing removes accumulated silt, clay, sand, and mineral debris to reopen choked water fissures and revive low-yield borewells.', '["Removes mud, sand, rust sludge & fallen debris", "Opens choked natural water fissures", "Restores flow in older or muddy borewells", "Recommended immediately after new drilling"]'::jsonb, '/assets/borewells/flushing.jpg', TRUE, 2),
  ('casing-pipe-installation', 'K.M Borewells', 'Casing Pipe Installation', 'Slotted & Plain UPVC / MS Protection', 'Quality slotted and plain UPVC/MS casing pipes installed through loose topsoil and clay layers to protect the borewell from collapse and sand ingress.', '["Prevents topsoil & clay collapse", "Heavy-duty plain & slotted options", "Clean pump-ready vertical handover", "Matched sizing for 4.5\" and 6.5\"+ bores"]'::jsonb, '/assets/products/pipes-cables.jpg', TRUE, 3),
  ('satellite-water-detection', 'K.M Borewells', 'Water Detecting by Satellite & Reporting', 'Pre-Drilling Site Assessment', 'Satellite-assisted groundwater detection and water reporting service listed on the official K.M Borewells banner to help plan drilling placement.', '["Listed on official K.M Borewells banner", "Pre-drilling groundwater reporting", "Helps plan rig positioning", "Site assessment across Sriperumbudur area"]'::jsonb, '/assets/banner/km-borewells-banner.jpg', TRUE, 4),
  ('borewell-camera-scanning', 'K.M Borewells', 'Borewell Scanning (Camera) & Reports', 'Internal Borewell Inspection', 'Camera-based borewell scanning and detailed scanning reports to inspect casing integrity, obstructions, depth, and water entry zones.', '["Listed on official K.M Borewells banner", "Visual internal borewell scanning", "Borewell scanning report provided", "Supports flushing or rescue planning"]'::jsonb, '/assets/borewells/install.jpg', TRUE, 5),
  ('submotor-pipe-lifting-rescue', 'K.M Borewells', 'Sub Motor & Pipe Lifting / Rescue', 'Rescue Stucked Submotors & Pipes', 'Specialized lifting and rescue service for removing submersible motors and column pipes, including recovering stuck motors and pipes inside borewells.', '["Sub motor & pipe lifting", "Rescue of stuck submersible motors", "Recovery of stuck pipes", "On-site assessment across Kanchipuram belt"]'::jsonb, '/assets/borewells/install.jpg', TRUE, 6),
  ('cri-pump-supply-sizing', 'K.M Enterprises', 'Authorised C.R.I. Pump Sales & Sizing', 'GST Billing & Official Dealer Warranty', 'Genuine factory-sealed C.R.I. submersible, monoblock, openwell, sewage, and pressure booster pumps supplied with depth-matched sizing and GST invoicing.', '["Authorised C.R.I. Pumps Dealer", "Correct head & HP matching", "GST billing (33EYNPM7859E1ZV)", "Official manufacturer warranty support"]'::jsonb, '/assets/showroom/showroom-interior.jpg', TRUE, 7),
  ('solar-pumping-solutions', 'K.M Enterprises', 'C.R.I. Solar Pumping Systems', 'Agricultural & Off-Grid Irrigation', 'Complete solar borewell pumping packages combining photovoltaic panels, smart MPPT controller, galvanized mounting structure, and C.R.I. submersible pump.', '["1.0 – 10 HP DC/AC solar systems", "Smart MPPT dry-run protection", "Galvanized steel mounting structure", "Daytime irrigation without EB bills"]'::jsonb, '/assets/products/solar-pump.jpg', TRUE, 8)
ON CONFLICT (slug) DO NOTHING;

-- 5. Gallery Items
INSERT INTO gallery_items (title, category, description, image_url, alt_text, is_spec_sheet, display_order) VALUES
  ('K.M Borewells Official Banner', 'Company Activities', 'Official promotional banner showcasing 4½" – 12" DIA drilling, flushing, camera scanning, water detection, and rescue services.', '/assets/banner/km-borewells-banner.jpg', 'K.M Borewells official banner', FALSE, 1),
  ('Hydraulic Borewell Drilling Rig', 'Borewell Drilling', 'K.M Borewells hydraulic DTH drilling rig operating in the Sriperumbudur region.', '/assets/borewells/hero-rig.jpg', 'Hydraulic borewell drilling rig', FALSE, 2),
  ('High-Pressure Borewell Flushing', 'Drilling Machinery', 'Air-compressor flushing clearing silt, mud, and rock dust to restore strong groundwater flow.', '/assets/borewells/flushing.jpg', 'High-pressure air compressor borewell flushing', FALSE, 3),
  ('K.M Borewells Storefront Exterior', 'Showroom', 'Official storefront at No. 2, Sri Sai Lakshmi Nagar, (Opp.) Jaya Hospital, Bangalore High Road, Sriperumbudur.', '/assets/showroom/storefront-exterior.jpg', 'K.M Borewells storefront exterior in Sriperumbudur', FALSE, 4),
  ('K.M Enterprises Showroom Interior', 'Showroom', 'Authorised C.R.I. Pumps retail showroom displaying submersible pumps, monoblocks, pipes, cables, and controllers.', '/assets/showroom/showroom-interior.jpg', 'K.M Enterprises showroom interior', FALSE, 5),
  ('Submersible Pump Installation', 'Borewell Drilling', 'Site fitment and submersible pump lowering across residential and commercial sites.', '/assets/borewells/install.jpg', 'Submersible pump installation at borewell site', FALSE, 6),
  ('Solar Water Pumping System', 'Solar Pumping Systems', 'C.R.I. photovoltaic solar borewell pumping system supplying daytime irrigation water.', '/assets/products/solar-pump.jpg', 'Solar water pumping system in agricultural field', FALSE, 7),
  ('UPVC Pipes, Cables & Fittings', 'Pipes', 'Heavy-duty threaded UPVC column pipes, waterproof blue cable coils, and brass fittings.', '/assets/products/pipes-cables.jpg', 'UPVC column pipes and blue submersible flat cable', FALSE, 8),
  ('C.R.I. Pumps Full Range Lineup', 'Pump Products', 'The most energy-efficient C.R.I. pumps, pipes, wires & cables, and solar pumping range.', '/assets/banner/cri-range-banner.jpg', 'C.R.I. Pumps product range banner', FALSE, 9),
  ('Submersible & Monoblock Studio Lineup', 'Motors', 'Overview of C.R.I. stainless steel submersible motors and monoblock pumps.', '/assets/gallery/pumps-studio.jpg', 'C.R.I. pumps studio lineup', FALSE, 10),
  ('CRI4R-3E/15 (1.5 HP)', 'Pump Products', '4" (100mm) 15-Stage Borewell Submersible Pump Set official spec sheet.', '/assets/products/cri4r-3e-15-splash.jpg', 'C.R.I. GENIE CRI4R-3E/15 spec sheet', TRUE, 11),
  ('GENIE2N/19 (1.5 HP)', 'Pump Products', '4" (100mm) 19-Stage Stainless Steel Borewell Submersible Pump Set spec sheet.', '/assets/products/genie-2n-19.jpg', 'C.R.I. GENIE2N/19 spec sheet', TRUE, 12),
  ('SR67/7.5/25C (7.5 HP)', 'Pump Products', '6" (150mm) Heavy-Duty 3-Phase 25-Stage Submersible Pump spec sheet.', '/assets/products/sr67-75-25c.jpg', 'C.R.I. SR67/7.5/25C spec sheet', TRUE, 13),
  ('PLANO 104 (1.0 HP)', 'Motors', 'Horizontal Openwell Submersible Pumpset official spec sheet.', '/assets/products/plano-104.jpg', 'C.R.I. PLANO 104 spec sheet', TRUE, 14),
  ('SLC-3D-07DS-115F (1.0 HP)', 'Pump Products', 'SL Series Heavy-Duty IP68 Sewage Pump official spec sheet.', '/assets/products/slc-3d-07ds-115f.jpg', 'C.R.I. SLC-3D-07DS-115F spec sheet', TRUE, 15),
  ('MIKI 100 (1.0 HP)', 'Motors', 'Self-Priming Monoblock Pump S1 Continuous Duty official spec sheet.', '/assets/products/miki-100.jpg', 'C.R.I. MIKI 100 spec sheet', TRUE, 16),
  ('TINY FORCE 50 (0.5 HP)', 'Motors', 'Centrifugal Regenerative Domestic Pump official spec sheet.', '/assets/products/tiny-force-50.jpg', 'C.R.I. TINY FORCE 50 spec sheet', TRUE, 17),
  ('ROYALE 100 (1.0 HP)', 'Motors', 'Centrifugal Regenerative Self-Priming Pump official spec sheet.', '/assets/products/royale-100.jpg', 'C.R.I. ROYALE 100 spec sheet', TRUE, 18),
  ('CPH-15 Pump Controller', 'Motors', 'Automatic Pump Controller (IP65, Max 1.5 kW / 10 bar) official spec sheet.', '/assets/products/cph-15-controller.jpg', 'C.R.I. CPH-15 controller spec sheet', TRUE, 19);

-- 6. Verified Business Info
INSERT INTO business_info (info_key, label, info_value, section, is_placeholder) VALUES
  ('company_name', 'Company Name', 'K.M Borewells & K.M Enterprises', 'identity', FALSE),
  ('tagline', 'Logo Tagline', 'WE SERVE WATER', 'identity', FALSE),
  ('proprietor', 'Proprietor', 'Mohammed Asim.T', 'identity', FALSE),
  ('gstin', 'GSTIN', '33EYNPM7859E1ZV', 'credentials', FALSE),
  ('dealership', 'Dealership', 'Authorised C.R.I. Pumps Dealer', 'credentials', FALSE),
  ('address', 'Address', 'No. 2, Sri Sai Lakshmi Nagar, (Opp.) Jaya Hospital, Bangalore High Road, Sriperumbudur, Kanchipuram District - 602 105.', 'contact', FALSE),
  ('phone_primary', 'Primary Phone / WhatsApp', '81482 89007', 'contact', FALSE),
  ('phone_secondary', 'Phone 2', '75500 07870', 'contact', FALSE),
  ('phone_tertiary', 'Phone 3', '94435 21907', 'contact', FALSE),
  ('whatsapp_number', 'WhatsApp E.164 Number', '918148289007', 'contact', FALSE),
  ('business_email', 'Business Email (Placeholder)', 'PLACEHOLDER — Add official business email in Admin Dashboard', 'contact', TRUE),
  ('business_hours', 'Business Hours (Placeholder)', 'PLACEHOLDER — Confirm working hours in Admin Dashboard', 'contact', TRUE),
  ('google_maps_url', 'Google Maps Link', 'https://maps.google.com/?q=Jaya+Hospital+Bangalore+High+Road+Sriperumbudur+602105', 'location', FALSE),
  ('service_areas', 'Verified Service Areas', 'Sriperumbudur (602 105), Sunguvarchatram, Oragadam, Kanchipuram, Pennalur & Irungattukottai, Thirumazhisai, Poonamallee, Nemili & Vallam', 'location', FALSE)
ON CONFLICT (info_key) DO NOTHING;

-- 7. Social Media Links (WhatsApp verified; others clearly labelled placeholders)
INSERT INTO social_media_links (platform, display_name, url, placeholder_note, is_configured, is_active, display_order) VALUES
  ('whatsapp', 'WhatsApp', 'https://wa.me/918148289007?text=Hello%20K.M%20Borewells%20%26%20K.M%20Enterprises%2C%20I%20would%20like%20to%20enquire.', 'Verified official WhatsApp conversation (+91 81482 89007).', TRUE, TRUE, 1),
  ('youtube', 'YouTube', 'https://www.youtube.com/@K.MBOREWELLSERVICE', 'Verified official YouTube channel (@K.MBOREWELLSERVICE).', TRUE, TRUE, 2),
  ('instagram', 'Instagram', '', 'Placeholder — Owner to add official Instagram profile URL in Admin Dashboard.', FALSE, TRUE, 3),
  ('facebook', 'Facebook', '', 'Placeholder — Owner to add official Facebook page URL in Admin Dashboard.', FALSE, TRUE, 4)
ON CONFLICT (platform) DO NOTHING;
