> **Repository Record (AD-008 §6):** Permanent hazard identifier registry for the Safety Intelligence Library, created with Package 003 r1. It lists every hazard identifier issued by Packages 001–003 and its status. Approved by AD-010 (November 26, 2026); released to production in v1.4.1-p1 (PO-009).

# Safety Intelligence Library — Hazard Identifier Registry

**Rules** (Response 001 Decision 2; Response 004 §2): identifiers are permanent and never reused. A consolidated or retired identifier stays listed. Canonical records are generalized rather than duplicated. User-facing hazard text may be revised by an approved decision without changing the identifier.

**Register status (P003 r2.1 and supplemental directive — implemented in production v1.4.1-p1, PO-009):** 123 identifiers — H-BT-001 to H-BT-036 (36), H-HW-001 to H-HW-043 (43), H-DF-001 to H-DF-044 (44). Next available: **H-HW-044**, **H-DF-045**. H-HW-043 added by PO decision of December 20, 2026 (PR #10, build p12c; pending Architect review and PO authorization).
- **Active:** 101 with H-HW-043 (PR #10, p12c); 100 before it = 74 in production v1.4.0-p1 + 26 Package 003 records implemented in the v1.4.1 test builds (H-DF-041 added by Architect Response 005 §9; H-DF-042 to H-DF-044 added in v1.4.1-dev4 by the Architect supplemental directive on temporary fall protection anchorage connectors). H-DF-017 has an assessment form for unconfirmed material (AD-010 §3.2).
- **Retired:** 22 = 4 (Packages 001–002) + 18 Package 003 consolidations (accepted by Architect Response 005 §2; take effect at implementation).
- **Text revisions (Architect Response 005 §1):** 8 approved records, marked † below, show the revised wording implemented in v1.4.1-dev1 (AD-010). Production v1.4.0-p1 keeps the prior wording, shown in Notes.

| Hazard ID | Status | Package | Hazard (current user-facing text) | Notes |
|---|---|---|---|---|
| H-BT-001 | Active (v1.4.0-p1; v1.4.1-p1) | P001 | Pinch points while fitting, bolting, anchoring or fastening † | v1.4.0-p1 wording: "Pinch points while fitting and bolting connections". Absorbs P003 H-DF-035 |
| H-BT-002 | Active (v1.4.0-p1; v1.4.1-p1) | P001 | Cuts and punctures from sharp metal surfaces, burrs, swarf, pipe ends and flanges † | v1.4.0-p1 wording: "Cuts from sharp metal surfaces, burrs, pipe ends and flanges". Absorbs P003 H-DF-007 |
| H-BT-003 | Active (v1.4.0-p1; v1.4.1-p1) | P001 | Wrench or socket slipping off the fastener, striking hands against steel | — |
| H-BT-004 | Active (v1.4.0-p1; v1.4.1-p1) | P001 | Sudden tool movement from torque reaction, kickback or binding | Absorbs P003 H-DF-003 |
| H-BT-005 | Retired | P001 | — | Consolidated into H-BT-003 (Response 001 Decision 5). Never reused. |
| H-BT-006 | Active (v1.4.0-p1; v1.4.1-p1) | P001 | Wrench, socket, extension, multiplier or tensioner component failing under load | — |
| H-BT-007 | Active (v1.4.0-p1; v1.4.1-p1) | P001 | Strain from applying force or from handling heavy torque, tensioning, drilling or fastening equipment † | v1.4.0-p1 wording: "Strain from applying force or from handling heavy torque or tensioning equipment". Absorbs P003 H-DF-037 |
| H-BT-008 | Active (v1.4.0-p1; v1.4.1-p1) | P001 | Repetitive hand and wrist strain | Absorbs P003 H-DF-037 |
| H-BT-009 | Active (v1.4.0-p1; v1.4.1-p1) | P001 | Loss of balance when a fastener breaks free or a tool slips | — |
| H-BT-010 | Active (v1.4.0-p1; v1.4.1-p1) | P001 | Contact with or entanglement in rotating tools, bits, cutters, chucks, sockets or extensions † | v1.4.0-p1 wording: "Fingers, gloves, clothing or lanyards caught in a rotating tool, bit, socket or extension". Absorbs P003 H-DF-001, H-DF-002 |
| H-BT-011 | Active (v1.4.0-p1; v1.4.1-p1) | P001 | Bolt snapping, or a seized nut breaking loose suddenly under applied force | — |
| H-BT-012 | Active (v1.4.0-p1; v1.4.1-p1) | P001 | Caught between or crushed by shifting steel members | — |
| H-BT-013 | Active (v1.4.0-p1; v1.4.1-p1) | P001 | Structural instability or collapse during erection, modification or removal | Absorbs P003 H-DF-016 |
| H-BT-014 | Active (v1.4.0-p1; v1.4.1-p1) | P001 | Struck by or caught between suspended structural steel | — |
| H-BT-015 | Active (v1.4.0-p1; v1.4.1-p1) | P001 | Structural member moving or collapsing when the hoisting line is released | — |
| H-BT-016 | Active (v1.4.0-p1; v1.4.1-p1) | P001 | First member falling when shared bolts are removed to make a double connection | — |
| H-BT-017 | Active (v1.4.0-p1; v1.4.1-p1) | P001 | Fall from an elevated work position | — |
| H-BT-018 | Active (v1.4.0-p1; v1.4.1-p1) | P001 | Dropped tools, equipment, hardware or materials striking personnel below | — |
| H-BT-019 | Active (v1.4.0-p1; v1.4.1-p1) | P001 | Noise exposure | — |
| H-BT-020 | Active (v1.4.0-p1; v1.4.1-p1) | P001 | Hand-arm vibration | Absorbs P003 H-DF-038 |
| H-BT-021 | Active (v1.4.0-p1; v1.4.1-p1) | P001 | Socket, bit, cutter or other attachment coming off, breaking or shattering, including an ejected chuck key or unsecured attachment † | v1.4.0-p1 wording: "Socket or attachment coming off or shattering". Absorbs P003 H-DF-004, H-DF-005 |
| H-BT-022 | Active (v1.4.0-p1; v1.4.1-p1) | P001 | Hand or body crushed at the torque reaction point | — |
| H-BT-023 | Active (v1.4.0-p1; v1.4.1-p1) | P001 | High-pressure hydraulic fluid injection | — |
| H-BT-024 | Active (v1.4.0-p1; v1.4.1-p1) | P001 | Hydraulic hose or fitting failure — fluid spray to eyes and face, slippery surfaces | — |
| H-BT-025 | Active (v1.4.0-p1; v1.4.1-p1) | P001 | Hose whip from pressurized hose or coupling separation | — |
| H-BT-026 | Active (v1.4.0-p1; v1.4.1-p1) | P001 | Electrical shock from powered tools and equipment | Absorbs P003 H-DF-020 |
| H-BT-027 | Active (v1.4.0-p1; v1.4.1-p1) | P001 | Trips from hoses and cords | — |
| H-BT-028 | Active (v1.4.0-p1; v1.4.1-p1) | P001 | Falling or ejected TC bolt splines, rivet mandrels or other spent fastener parts † | v1.4.0-p1 wording: "Falling or ejected TC bolt splines". Absorbs P003 H-DF-034 |
| H-BT-029 | Active (v1.4.0-p1; v1.4.1-p1) | P001 | Flying fragments, or a drift pin ejected when struck | Absorbs P003 H-DF-036 |
| H-BT-030 | Active (v1.4.0-p1; v1.4.1-p1) | P001 | Hand struck by a missed hammer blow | Absorbs P003 H-DF-036 |
| H-BT-031 | Active (v1.4.0-p1; v1.4.1-p1) | P001 | Structural connection failure from incorrect installation, tightening or welding | — |
| H-BT-032 | Active (v1.4.0-p1; v1.4.1-p1) | P001 | Falling debris, particles or slag entering the eyes or ears during overhead work | — |
| H-BT-033 | Active (v1.4.0-p1; v1.4.1-p1) | P001 | Stud, puller or tensioner component ejected under hydraulic pressure | — |
| H-BT-034 | Active (v1.4.0-p1; v1.4.1-p1) | P001 | Sudden release of stud preload during detensioning, or when a tensioned nut is loosened by other means | — |
| H-BT-035 | Active (v1.4.0-p1; v1.4.1-p1) | P001 | Fingers pinched or crushed at tensioners during positioning, pressurizing and nut turning | — |
| H-BT-036 | Active (v1.4.0-p1; v1.4.1-p1) | P001 | Bolted or welded pressure-boundary joint failing or leaking from incorrect assembly, welding or repair | — |
| H-HW-001 | Active (v1.4.0-p1; v1.4.1-p1) | P002 | Fire from hot work sparks, slag, flame or heat | — |
| H-HW-002 | Active (v1.4.0-p1; v1.4.1-p1) | P002 | Fire spreading to concealed or adjacent spaces | — |
| H-HW-003 | Active (v1.4.0-p1; v1.4.1-p1) | P002 | Delayed ignition or smoldering fire after hot work | — |
| H-HW-004 | Active (v1.4.0-p1; v1.4.1-p1) | P002 | Explosion or fire when hot work ignites a flammable atmosphere | — |
| H-HW-005 | Active (v1.4.0-p1; v1.4.1-p1) | P002 | Combustible dust ignition or explosion | — |
| H-HW-006 | Active (v1.4.0-p1; v1.4.1-p1) | P002 | Burns from sparks, molten metal and slag | — |
| H-HW-007 | Active (v1.4.0-p1; v1.4.1-p1) | P002 | Burns from direct torch flame | — |
| H-HW-008 | Active (v1.4.0-p1; v1.4.1-p1) | P002 | Burns from touching recently heated material | Absorbs P003 H-DF-007 |
| H-HW-009 | Active (v1.4.0-p1; v1.4.1-p1) | P002 | Eye and skin injury from arc or flame radiation (welder's flash) | — |
| H-HW-010 | Active (v1.4.0-p1; v1.4.1-p1) | P002 | Arc radiation reaching nearby workers | — |
| H-HW-011 | Active (v1.4.0-p1; v1.4.1-p1) | P002 | Electrical shock from the welding circuit | — |
| H-HW-012 | Active (v1.4.0-p1; v1.4.1-p1) | P002 | Inhalation of welding or cutting fume | — |
| H-HW-013 | Active (v1.4.0-p1; v1.4.1-p1) | P002 | Hexavalent chromium exposure | — |
| H-HW-014 | Active (v1.4.0-p1; v1.4.1-p1) | P002 | Zinc oxide fume exposure (metal fume fever) | — |
| H-HW-015 | Active (v1.4.0-p1; v1.4.1-p1) | P002 | Manganese fume exposure | — |
| H-HW-016 | Active (v1.4.0-p1; v1.4.1-p1) | P002 | Lead exposure from cutting, welding or grinding lead-coated surfaces | — |
| H-HW-017 | Active (v1.4.0-p1; v1.4.1-p1) | P002 | Cadmium fume exposure | — |
| H-HW-018 | Active (v1.4.0-p1; v1.4.1-p1) | P002 | Toxic gases from heating coatings, residues or solvents | — |
| H-HW-019 | Active (v1.4.0-p1; v1.4.1-p1) | P002 | Oxygen deficiency from shielding or purge gas | — |
| H-HW-020 | Active (v1.4.0-p1; v1.4.1-p1) | P002 | Oxygen enrichment increasing fire intensity | — |
| H-HW-021 | Active (v1.4.0-p1; v1.4.1-p1) | P002 | Heat stress and heat illness | — |
| H-HW-022 | Active (v1.4.0-p1; v1.4.1-p1) | P002 | Cylinder rupture or valve break-off turning the cylinder into a projectile | — |
| H-HW-023 | Active (v1.4.0-p1; v1.4.1-p1) | P002 | Cylinder damage from heat, impact or an arc strike | — |
| H-HW-024 | Active (v1.4.0-p1; v1.4.1-p1) | P002 | Fuel gas leak and ignition | — |
| H-HW-025 | Active (v1.4.0-p1; v1.4.1-p1) | P002 | Flashback or sustained backfire into the torch, hoses or regulators | — |
| H-HW-026 | Active (v1.4.0-p1; v1.4.1-p1) | P002 | Fire in oxygen equipment from oil, grease or contamination | — |
| H-HW-027 | Active (v1.4.0-p1; v1.4.1-p1) | P002 | Grinding or cut-off wheel breaking apart at speed | — |
| H-HW-028 | Active (v1.4.0-p1; v1.4.1-p1) | P002 | Cuts from contact with a spinning wheel | — |
| H-HW-029 | Active (v1.4.0-p1; v1.4.1-p1) | P002 | Flying particles, sparks and fragments | Absorbs P003 H-DF-006 |
| H-HW-030 | Active (v1.4.0-p1; v1.4.1-p1) | P002 | Tool starting or discharging unexpectedly during an attachment change, jam clearing, adjustment or servicing † | v1.4.0-p1 wording: "Tool starting unexpectedly during a wheel change or adjustment". Absorbs P003 H-DF-009 |
| H-HW-031 | Active (v1.4.0-p1; v1.4.1-p1) | P002 | Workpiece moving, rotating, rolling or binding during drilling, cutting or grinding † | v1.4.0-p1 wording: "Workpiece moving, rolling or binding during cutting or grinding". Absorbs P003 H-DF-008 |
| H-HW-032 | Active (v1.4.0-p1; v1.4.1-p1) | P002 | Cut-free material falling, swinging or springing | — |
| H-HW-033 | Retired | P002 | — | Consolidated into H-BT-013 (Response 004 §2). Never reused. |
| H-HW-034 | Active (v1.4.0-p1; v1.4.1-p1) | P002 | Explosion when heating, cutting or welding a container or equipment with residual contents | — |
| H-HW-035 | Active (v1.4.0-p1; v1.4.1-p1) | P002 | Release of process contents or stored energy during hot work | — |
| H-HW-036 | Active (v1.4.0-p1; v1.4.1-p1) | P002 | Fall protection equipment burned, melted or weakened by hot work | — |
| H-HW-037 | Active (v1.4.0-p1; v1.4.1-p1) | P002 | Rigging or lifting equipment weakened by heat or welding current | — |
| H-HW-038 | Active (v1.4.0-p1; v1.4.1-p1) | P002 | Clothing or protective equipment catching fire | — |
| H-HW-039 | Retired | P002 | — | Consolidated into H-BT-031 (Response 004 §2). Never reused. |
| H-HW-040 | Retired | P002 | — | Consolidated into H-BT-036 (Response 004 §2). Never reused. |
| H-HW-041 | Active (v1.4.0-p1; v1.4.1-p1) | P002 | Carbon monoxide build-up from engines, generators or fuel-fired equipment | — |
| H-HW-042 | Active (v1.4.0-p1; v1.4.1-p1) | P002 | Radioactive and respirable dust from grinding thoriated tungsten electrodes | — |
| H-HW-043 | Active — candidate p12c (PR #10; PO decision December 20, 2026) | PO-2026-12-20 | Flammable or combustible materials near the hot work | Applicability: same as H-HW-001 (definite hot work → offered; possible hot work → offered to confirm). A step that names torch work or hot work is hot work. Controls: C-000114, C-000116, C-000115, C-000118, C-000121 |
| H-DF-001 | Retired — consolidation (v1.4.1-dev1) | P003 | — | Consolidated into H-BT-010 (accepted, AR-005 §2). Never reused. |
| H-DF-002 | Retired — consolidation (v1.4.1-dev1) | P003 | — | Consolidated into H-BT-010 (accepted, AR-005 §2). Never reused. |
| H-DF-003 | Retired — consolidation (v1.4.1-dev1) | P003 | — | Consolidated into H-BT-004 (accepted, AR-005 §2). Never reused. |
| H-DF-004 | Retired — consolidation (v1.4.1-dev1) | P003 | — | Consolidated into H-BT-021 (accepted, AR-005 §2). Never reused. |
| H-DF-005 | Retired — consolidation (v1.4.1-dev1) | P003 | — | Consolidated into H-BT-021 (accepted, AR-005 §2). Never reused. |
| H-DF-006 | Retired — consolidation (v1.4.1-dev1) | P003 | — | Consolidated into H-HW-029 (accepted, AR-005 §2). Never reused. |
| H-DF-007 | Retired — consolidation (v1.4.1-dev1) | P003 | — | Consolidated into H-BT-002, H-HW-008 (accepted, AR-005 §2). Never reused. |
| H-DF-008 | Retired — consolidation (v1.4.1-dev1) | P003 | — | Consolidated into H-HW-031 (accepted, AR-005 §2). Never reused. |
| H-DF-009 | Retired — consolidation (v1.4.1-dev1) | P003 | — | Consolidated into H-HW-030 (accepted, AR-005 §2). Never reused. |
| H-DF-010 | Active — production v1.4.1-p1 (AD-010; PO-009) | P003 | Magnetic drill shifting, detaching or falling when its holding force is lost | — |
| H-DF-011 | Active — production v1.4.1-p1 (AD-010; PO-009) | P003 | Core drill or stand moving, rotating or detaching during drilling | — |
| H-DF-012 | Active — production v1.4.1-p1 (AD-010; PO-009) | P003 | Bit, core or breakthrough material coming through or falling on the opposite side or below | — |
| H-DF-013 | Active — production v1.4.1-p1 (AD-010; PO-009) | P003 | Contact with concealed energized conductors when drilling or fastening into walls, floors, slabs, ceilings or equipment | — |
| H-DF-014 | Active — production v1.4.1-p1 (AD-010; PO-009) | P003 | Release of contents from concealed or adjacent piping, process lines or equipment damaged by drilling or fastening | — |
| H-DF-015 | Active — production v1.4.1-p1 (AD-010; PO-009) | P003 | Sudden release of post-tensioning tendon energy when drilling, coring, cutting or fastening into post-tensioned concrete | — |
| H-DF-016 | Retired — consolidation (v1.4.1-dev1) | P003 | — | Consolidated into H-BT-013 (accepted, AR-005 §2). Never reused. |
| H-DF-017 | Active — production v1.4.1-p1 (AD-010; PO-009) | P003 | Respirable crystalline silica exposure | — |
| H-DF-018 | Active — production v1.4.1-p1 (AD-010; PO-009) | P003 | Inhalation of dust from drilling, cutting or sanding wood, drywall, metal or composite materials | — |
| H-DF-019 | Active — production v1.4.1-p1 (AD-010; PO-009) | P003 | Exposure to lead, asbestos or other hazardous materials disturbed by drilling, cutting or fastening into existing coatings or building materials | — |
| H-DF-020 | Retired — consolidation (v1.4.1-dev1) | P003 | — | Consolidated into H-BT-026 (accepted, AR-005 §2). Never reused. |
| H-DF-021 | Active — production v1.4.1-p1 (AD-010; PO-009) | P003 | Slips on water, slurry or other wet material on walking and working surfaces | — |
| H-DF-022 | Active — production v1.4.1-p1 (AD-010; PO-009) | P003 | Skin and eye burns from wet cement, concrete slurry or other alkaline material | — |
| H-DF-023 | Active — production v1.4.1-p1 (AD-010; PO-009) | P003 | Skin, eye or respiratory exposure to anchor adhesives and their components | — |
| H-DF-024 | Active — production v1.4.1-p1 (AD-010; PO-009) | P003 | Anchor failure or pullout from incorrect selection, installation, curing or substrate | Absorbs H-DF-025 |
| H-DF-025 | Retired — consolidation (v1.4.1-dev1) | P003 | — | Consolidated into H-DF-024 (accepted, AR-005 §2). Never reused. |
| H-DF-026 | Active — production v1.4.1-p1 (AD-010; PO-009) | P003 | Failure of an anchor used for fall protection, suspended access or lifting | — |
| H-DF-027 | Active — production v1.4.1-p1 (AD-010; PO-009) | P003 | Unintended discharge of a powder-actuated tool | — |
| H-DF-028 | Active — production v1.4.1-p1 (AD-010; PO-009) | P003 | Fastener ricochet, deflection, fragmentation or rebound | Absorbs H-DF-033 |
| H-DF-029 | Active — production v1.4.1-p1 (AD-010; PO-009) | P003 | Fastener passing through the material and striking people, services or equipment behind it | — |
| H-DF-030 | Active — production v1.4.1-p1 (AD-010; PO-009) | P003 | Delayed discharge after a powder-actuated tool misfire | — |
| H-DF-031 | Active — production v1.4.1-p1 (AD-010; PO-009) | P003 | Fire or explosion from powder loads, fuel cells or fastening tools in a flammable atmosphere or near heat | — |
| H-DF-032 | Active — production v1.4.1-p1 (AD-010; PO-009) | P003 | Unintended discharge of a nail or staple from a powered nailer or stapler | — |
| H-DF-033 | Retired — consolidation (v1.4.1-dev1) | P003 | — | Consolidated into H-DF-028 (accepted, AR-005 §2). Never reused. |
| H-DF-034 | Retired — consolidation (v1.4.1-dev1) | P003 | — | Consolidated into H-BT-028 (accepted, AR-005 §2). Never reused. |
| H-DF-035 | Retired — consolidation (v1.4.1-dev1) | P003 | — | Consolidated into H-BT-001 (accepted, AR-005 §2). Never reused. |
| H-DF-036 | Retired — consolidation (v1.4.1-dev1) | P003 | — | Consolidated into H-BT-029, H-BT-030 (accepted, AR-005 §2). Never reused. |
| H-DF-037 | Retired — consolidation (v1.4.1-dev1) | P003 | — | Consolidated into H-BT-007, H-BT-008 (accepted, AR-005 §2). Never reused. |
| H-DF-038 | Retired — consolidation (v1.4.1-dev1) | P003 | — | Consolidated into H-BT-020 (accepted, AR-005 §2). Never reused. |
| H-DF-039 | Active — production v1.4.1-p1 (AD-010; PO-009) | P003 | Rechargeable battery overheating, fire or thermal runaway | — |
| H-DF-040 | Active — production v1.4.1-p1 (AD-010; PO-009) | P003 | Compressed air entering the skin, eyes or body | — |
| H-DF-041 | Active — production v1.4.1-p1 (AD-010; PO-009) | P003 | Exposure to electromagnetic fields from induction heating equipment | — |
| H-DF-042 | Active — production v1.4.1-p1 (Architect supplemental directive — temporary fall protection anchorage connectors; PO-009) | P003 | Beam anchorage connector traveling off the beam end or through a flange gap or discontinuity, or disengaging from the flange | — |
| H-DF-043 | Active — production v1.4.1-p1 (Architect supplemental directive — temporary fall protection anchorage connectors; PO-009) | P003 | Swing fall — striking structure or a lower level after a fall from an offset anchorage | — |
| H-DF-044 | Active — production v1.4.1-p1 (Architect supplemental directive — temporary fall protection anchorage connectors; PO-009) | P003 | Insufficient fall clearance — striking a lower level or obstruction before the fall is arrested | — |
