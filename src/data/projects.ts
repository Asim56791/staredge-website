export type ServiceDiscipline = 'Architecture' | 'Interior Design' | 'Construction';
export type SectorCategory = 'Commercial' | 'Residential' | 'Institutional & Civic' | 'Interior Spaces';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  location: string;
  disciplines: ServiceDiscipline[];
  sector: SectorCategory;
  coverImage: string;
  gallery: {
    src: string;
    caption: string;
  }[];
  summary: string;
  scope: string[];
  /** Controls asymmetrical editorial grid spans on desktop */
  layout: 'feature-wide' | 'feature-tall' | 'standard' | 'square';
  pdfPages: string;
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'automall',
    index: '01',
    title: 'Automall',
    subtitle: 'Multi-Level Auto Parts Commercial Complex',
    location: 'Commercial Hub',
    disciplines: ['Architecture', 'Construction'],
    sector: 'Commercial',
    coverImage: '/assets/portfolio/p05_01.jpg',
    gallery: [
      {
        src: '/assets/portfolio/p05_01.jpg',
        caption: 'Automall twin-tower glazed facade with cantilevered sky-bridges and retail podium.',
      },
    ],
    summary:
      'A landmark commercial destination engineered for automotive retail and showroom operations, pairing expansive double-glazed curtain walls with sculpted wrap-around cantilevered terraces.',
    scope: ['Architectural Design', 'Commercial Facade Engineering', 'Turnkey Construction'],
    layout: 'feature-tall',
    pdfPages: 'Page 05',
  },
  {
    id: 'farmhouse-gulberg-green',
    index: '02',
    title: 'Farmhouse — Gulberg Green',
    subtitle: 'Classical Estate Residence & Landscaped Grounds',
    location: 'Gulberg Green, Islamabad',
    disciplines: ['Architecture', 'Construction'],
    sector: 'Residential',
    coverImage: '/assets/portfolio/p06_01.jpg',
    gallery: [
      {
        src: '/assets/portfolio/p06_01.jpg',
        caption: 'Grand neoclassical facade overlooking manicured lawns and poolside terrace.',
      },
      {
        src: '/assets/portfolio/p06_02.jpg',
        caption: 'Alternate elevation study highlighting symmetrical arches and columned portico.',
      },
    ],
    summary:
      'A sprawling luxury farmhouse in Gulberg Green, Islamabad featuring formal neoclassical proportions, arched loggias, terraced balconies, and seamless indoor-outdoor poolside living.',
    scope: ['Estate Architecture', 'Landscape Integration', 'Full Build Execution'],
    layout: 'feature-wide',
    pdfPages: 'Page 06',
  },
  {
    id: 'office-building-lahore',
    index: '03',
    title: 'Office Building — Lahore',
    subtitle: 'Biophilic Commercial Headquarters (RCDP)',
    location: 'Lahore, Pakistan',
    disciplines: ['Architecture', 'Construction'],
    sector: 'Commercial',
    coverImage: '/assets/portfolio/p07_01.jpg',
    gallery: [
      {
        src: '/assets/portfolio/p07_01.jpg',
        caption: 'Front elevation showcasing diagonal dark-metal framing and cantilevered planter boxes.',
      },
      {
        src: '/assets/portfolio/p01_02.jpg',
        caption: 'Dusk corner perspective with illuminated ground-floor retail gallery.',
      },
      {
        src: '/assets/portfolio/p07_02.jpg',
        caption: 'Corner approach highlighting vertical architectural fins and sky-lit atrium.',
      },
      {
        src: '/assets/portfolio/p07_03.jpg',
        caption: 'Detail facade study of cascading terrace greenery and curtain-wall glazing.',
      },
    ],
    summary:
      'A bold contemporary corporate building in Lahore defined by sharp diagonal geometries, deep charcoal metal cladding, reflective glazing, and living vertical planter terraces.',
    scope: ['Commercial Architecture', 'Biophilic Facade System', 'Structural Planning'],
    layout: 'standard',
    pdfPages: 'Pages 01, 07',
  },
  {
    id: 'apartment-building-islamabad',
    index: '04',
    title: 'Apartment Building — Islamabad',
    subtitle: 'Multi-Storey Urban Residential Development',
    location: 'Islamabad',
    disciplines: ['Architecture', 'Construction'],
    sector: 'Residential',
    coverImage: '/assets/portfolio/p08_02.jpg',
    gallery: [
      {
        src: '/assets/portfolio/p08_02.jpg',
        caption: 'Primary elevation featuring articulated balconies and warm material accents.',
      },
      {
        src: '/assets/portfolio/p08_01.jpg',
        caption: 'Perspective view of rhythmic apartment bays and ground-level podium.',
      },
    ],
    summary:
      'Designed for contemporary vertical living in Islamabad, balancing private recessed balconies, daylight maximization, and an approachable street-level facade.',
    scope: ['Multi-Family Architecture', 'Spatial Efficiency', 'Facade Detailing'],
    layout: 'square',
    pdfPages: 'Page 08',
  },
  {
    id: 'highrise-buildings',
    index: '05',
    title: 'High-Rise Buildings',
    subtitle: 'Mixed-Use Towers & Corporate Skyline Series',
    location: 'Pakistan',
    disciplines: ['Architecture', 'Construction'],
    sector: 'Commercial',
    coverImage: '/assets/portfolio/p10_01.jpg',
    gallery: [
      {
        src: '/assets/portfolio/p10_01.jpg',
        caption: 'High-rise automotive & retail facilitation tower with fluid horizontal floor plates.',
      },
      {
        src: '/assets/portfolio/p10_02.jpg',
        caption: 'Evening illumination study of double-height showroom podium.',
      },
      {
        src: '/assets/portfolio/p10_03.jpg',
        caption: 'Tower massing and upper-level cantilevered deck detail.',
      },
      {
        src: '/assets/portfolio/p11_01.jpg',
        caption: 'High-rise Series II: sculpted vertical tower with rhythmic louver fins.',
      },
      {
        src: '/assets/portfolio/p11_02.jpg',
        caption: 'High-rise Series II mid-section curtain wall and terrace articulation.',
      },
      {
        src: '/assets/portfolio/p11_03.jpg',
        caption: 'High-rise Series II street-level entrance plaza.',
      },
      {
        src: '/assets/portfolio/p12_01.jpg',
        caption: 'One Homes High-Rise: fluid undulating wrap-around residential balconies.',
      },
      {
        src: '/assets/portfolio/p12_02.jpg',
        caption: 'One Homes evening facade elevation showing warm apartment glow.',
      },
    ],
    summary:
      'A comprehensive portfolio of high-rise commercial, mixed-use, and residential towers combining aerodynamic floor-plate geometry, LED-accented soffits, and high-capacity retail podiums.',
    scope: ['High-Rise Massing', 'Mixed-Use Podium Design', 'Curtain Wall Detailing'],
    layout: 'feature-wide',
    pdfPages: 'Pages 10–12',
  },
  {
    id: 'cottages-murree',
    index: '06',
    title: 'Cottages — Murree',
    subtitle: 'Alpine Gabled Villas & Landscaped Enclave',
    location: 'Murree',
    disciplines: ['Architecture', 'Construction'],
    sector: 'Residential',
    coverImage: '/assets/portfolio/p16_01.png',
    gallery: [
      {
        src: '/assets/portfolio/p16_01.png',
        caption: 'Cluster of steep-gabled mountain cottages framed by timber cladding and manicured hedges.',
      },
      {
        src: '/assets/portfolio/p16_02.png',
        caption: 'Close architectural study of timber-and-glass gable elevation.',
      },
    ],
    summary:
      'Set amidst the pine-clad hills of Murree, these steep-pitched alpine cottages pair warm vertical timber siding and expansive double-height glazing with shared landscaped courtyards.',
    scope: ['Alpine Residential Design', 'Cluster Site Planning', 'Timber & Steel Detailing'],
    layout: 'feature-wide',
    pdfPages: 'Pages 01, 16',
  },
  {
    id: 'food-street-blue-area',
    index: '07',
    title: 'Food Street — Blue Area',
    subtitle: 'Civic Promenade & Culinary Arcade',
    location: 'Blue Area, Islamabad',
    disciplines: ['Architecture', 'Construction'],
    sector: 'Institutional & Civic',
    coverImage: '/assets/portfolio/p14_01.jpg',
    gallery: [
      {
        src: '/assets/portfolio/p14_01.jpg',
        caption: 'Geometric jaali arcade and palm-lined pedestrian dining promenade.',
      },
      {
        src: '/assets/portfolio/p14_02.jpg',
        caption: 'Upper-terrace open-air dining decks overlooking Blue Area boulevard.',
      },
      {
        src: '/assets/portfolio/p14_03.jpg',
        caption: 'Streetscape integration with cycle lane, heritage lamps, and shaded seating.',
      },
    ],
    summary:
      'An open-air culinary destination in Blue Area, Islamabad featuring pointed Islamic-contemporary arches, intricate geometric screenwork, rooftop dining decks, and pedestrian-first streetscaping.',
    scope: ['Urban Placemaking', 'Commercial Arcade Architecture', 'Public Realm Landscaping'],
    layout: 'standard',
    pdfPages: 'Page 14',
  },
  {
    id: 'roundabout-designs',
    index: '08',
    title: 'Roundabout Designs',
    subtitle: 'Civic Landmarks & Urban Sculptural Monuments',
    location: 'Civic Urban Corridors',
    disciplines: ['Architecture', 'Construction'],
    sector: 'Institutional & Civic',
    coverImage: '/assets/portfolio/p09_01.jpg',
    gallery: [
      {
        src: '/assets/portfolio/p09_01.jpg',
        caption: 'Primary roundabout monument concept with landscaped concentric tiers.',
      },
      {
        src: '/assets/portfolio/p09_02.jpg',
        caption: 'Evening lighting and kinetic structural arch roundabout study.',
      },
      {
        src: '/assets/portfolio/p09_03.jpg',
        caption: 'Urban intersection monument integrating water feature and stone plinths.',
      },
    ],
    summary:
      'Civic roundabout installations crafted as recognizable urban wayfinding landmarks — uniting architectural steelwork, monumental stone bases, night lighting, and botanical rings.',
    scope: ['Urban Monument Design', 'Landscape Architecture', 'Civic Execution'],
    layout: 'standard',
    pdfPages: 'Page 09',
  },
  {
    id: 'themed-cafe',
    index: '09',
    title: 'Themed Cafe — Design & Execution',
    subtitle: 'Gothic Stonework Facade Transformation',
    location: 'Pakistan',
    disciplines: ['Construction', 'Architecture', 'Interior Design'],
    sector: 'Commercial',
    coverImage: '/assets/portfolio/p15_01.jpg',
    gallery: [
      {
        src: '/assets/portfolio/p15_01.jpg',
        caption: 'Design-to-site execution progression: masonry arch framing to textured stone facade.',
      },
      {
        src: '/assets/portfolio/p15_02.jpg',
        caption: 'On-site craftsman detailing and pitched turret cladding in progress.',
      },
      {
        src: '/assets/portfolio/p15_03.jpg',
        caption: 'Architectural elevation and execution documentation.',
      },
    ],
    summary:
      'Full concept-to-construction execution transforming an existing commercial bay into a bespoke themed cafe with hand-crafted stone cladding, gothic lancet windows, and pitched dormers.',
    scope: ['Themed Concept Design', 'Artisanal Stone Execution', 'Turnkey Delivery'],
    layout: 'standard',
    pdfPages: 'Page 15',
  },
  {
    id: 'residential-modern-villas',
    index: '10',
    title: 'Residential Projects — Modern Villas',
    subtitle: 'Contemporary Private Residences Series',
    location: 'Islamabad & Rawalpindi',
    disciplines: ['Architecture', 'Construction'],
    sector: 'Residential',
    coverImage: '/assets/portfolio/p17_01.jpg',
    gallery: [
      {
        src: '/assets/portfolio/p17_01.jpg',
        caption: 'Residence 40: travertine cladding, floating pergola canopy, and glass terrace.',
      },
      {
        src: '/assets/portfolio/p17_02.jpg',
        caption: 'Evening view showing architectural soffit lighting and boundary planters.',
      },
      {
        src: '/assets/portfolio/p17_03.jpg',
        caption: 'Driveway and double-height entrance detail.',
      },
      {
        src: '/assets/portfolio/p18_01.jpg',
        caption: 'Contemporary Villa II: cantilevered slate-grey volume with timber soffits.',
      },
      {
        src: '/assets/portfolio/p18_02.jpg',
        caption: 'Contemporary Villa II side perspective and garden terrace.',
      },
      {
        src: '/assets/portfolio/p18_03.jpg',
        caption: 'Contemporary Villa II warm dusk elevation.',
      },
      {
        src: '/assets/portfolio/p19_01.jpg',
        caption: 'Contemporary Villa III: horizontal linear composition with recessed glazing.',
      },
      {
        src: '/assets/portfolio/p19_02.jpg',
        caption: 'Contemporary Villa III panoramic facade view.',
      },
      {
        src: '/assets/portfolio/p20_01.jpg',
        caption: 'Contemporary Villa IV: sculptural white frames and warm wood screens.',
      },
      {
        src: '/assets/portfolio/p20_02.jpg',
        caption: 'Contemporary Villa IV corner lawn and pergola elevation.',
      },
      {
        src: '/assets/portfolio/p20_03.jpg',
        caption: 'Contemporary Villa IV courtyard entrance view.',
      },
    ],
    summary:
      'A curated collection of bespoke contemporary residences showcasing clean rectilinear massing, natural travertine and wood finishes, floating steel pergolas, and layered privacy screens.',
    scope: ['Custom Residential Architecture', '3D Visualization', 'Turnkey Construction'],
    layout: 'feature-wide',
    pdfPages: 'Pages 17–20',
  },
  {
    id: 'farmhouse-estates',
    index: '11',
    title: 'Farmhouse Designs',
    subtitle: 'Resort-Scale Private Country Estates',
    location: 'Islamabad Region',
    disciplines: ['Architecture', 'Construction'],
    sector: 'Residential',
    coverImage: '/assets/portfolio/p13_01.jpg',
    gallery: [
      {
        src: '/assets/portfolio/p13_01.jpg',
        caption: 'Signature farmhouse retreat with wide-span pavilion glazing and reflection lawns.',
      },
      {
        src: '/assets/portfolio/p13_02.jpg',
        caption: 'Estate side terrace and shaded outdoor lounge.',
      },
      {
        src: '/assets/portfolio/p13_03.jpg',
        caption: 'Driveway approach and landscaped entry court.',
      },
      {
        src: '/assets/portfolio/p21_01.jpg',
        caption: 'Country Farmhouse II: low-slung contemporary pavilion with timber eaves.',
      },
      {
        src: '/assets/portfolio/p21_02.jpg',
        caption: 'Country Farmhouse II garden elevation.',
      },
    ],
    summary:
      'Expansive farmhouse sanctuaries designed around panoramic garden sightlines, deep shaded verandas, and serene indoor-outdoor hospitality suites.',
    scope: ['Master Estate Planning', 'Pavilion Architecture', 'Outdoor Living'],
    layout: 'standard',
    pdfPages: 'Pages 13, 21',
  },
  {
    id: 'school-campus',
    index: '12',
    title: 'School Campus',
    subtitle: 'Symmetrical Academic Wings & Central Quadrangle',
    location: 'Pakistan',
    disciplines: ['Architecture', 'Construction'],
    sector: 'Institutional & Civic',
    coverImage: '/assets/portfolio/p22_01.jpg',
    gallery: [
      {
        src: '/assets/portfolio/p22_01.jpg',
        caption: 'Symmetrical brick-and-stone academic wings flanking a central domed administration block.',
      },
      {
        src: '/assets/portfolio/p22_02.jpg',
        caption: 'Perspective view of sun-shaded vertical louver classrooms and colonnade entrance.',
      },
    ],
    summary:
      'An institutional educational campus combining timeless brick masonry, vertical sun-shading fins for natural classroom comfort, and classical domed porticoes.',
    scope: ['Educational Architecture', 'Campus Zoning', 'Institutional Construction'],
    layout: 'feature-wide',
    pdfPages: 'Page 22',
  },
  {
    id: 'hostel-complex',
    index: '13',
    title: 'Hostel Complex',
    subtitle: 'Purpose-Built Student Accommodation',
    location: 'Pakistan',
    disciplines: ['Architecture', 'Construction'],
    sector: 'Institutional & Civic',
    coverImage: '/assets/portfolio/p23_02.jpg',
    gallery: [
      {
        src: '/assets/portfolio/p23_02.jpg',
        caption: 'Multi-storey hostel facade with ventilated brick-and-plaster bays.',
      },
      {
        src: '/assets/portfolio/p23_01.jpg',
        caption: 'Courtyard and entrance elevation study.',
      },
    ],
    summary:
      'High-capacity residential hostel architecture engineered for natural cross-ventilation, durable low-maintenance facades, and well-organized student communal zones.',
    scope: ['Institutional Housing', 'Modular Room Planning', 'Structural Engineering'],
    layout: 'standard',
    pdfPages: 'Page 23',
  },
  {
    id: 'corporate-offices',
    index: '14',
    title: 'Offices & Corporate Buildings',
    subtitle: 'Modern Workplaces & Institutional Headquarters',
    location: 'Pakistan',
    disciplines: ['Architecture', 'Construction'],
    sector: 'Commercial',
    coverImage: '/assets/portfolio/p24_01.jpg',
    gallery: [
      {
        src: '/assets/portfolio/p24_01.jpg',
        caption: 'Corporate office building with rhythmic timber louvers and stone-framed portals.',
      },
      {
        src: '/assets/portfolio/p24_02.jpg',
        caption: 'Panoramic facade view highlighting double-height entrance canopy.',
      },
      {
        src: '/assets/portfolio/p24_03.jpg',
        caption: 'Side architectural massing and landscaped perimeter.',
      },
      {
        src: '/assets/portfolio/p26_01.jpg',
        caption: 'EOBI House multi-storey glazed commercial office tower.',
      },
      {
        src: '/assets/portfolio/p26_02.jpg',
        caption: 'EOBI House corner elevation and structural glazing grid.',
      },
    ],
    summary:
      'Contemporary corporate office developments ranging from low-rise timber-and-concrete headquarters to multi-storey institutional towers such as EOBI House.',
    scope: ['Commercial Architecture', 'Corporate Facades', 'Turnkey Build'],
    layout: 'standard',
    pdfPages: 'Pages 24, 26',
  },
  {
    id: 'bank-design',
    index: '15',
    title: 'Bank Design',
    subtitle: 'Commercial Banking Branch & Facade Architecture',
    location: 'Pakistan',
    disciplines: ['Architecture', 'Construction'],
    sector: 'Commercial',
    coverImage: '/assets/portfolio/p25_01.jpg',
    gallery: [
      {
        src: '/assets/portfolio/p25_01.jpg',
        caption: 'Primary banking facade blending stone monumentality with transparent customer halls.',
      },
      {
        src: '/assets/portfolio/p25_02.jpg',
        caption: 'Entrance portal and ATM vestibule geometry.',
      },
      {
        src: '/assets/portfolio/p25_03.jpg',
        caption: 'Full street-front elevation study.',
      },
    ],
    summary:
      'Secure yet welcoming banking architecture uniting high-visibility glazed customer lobbies, clean stone piers, and clear institutional brand presence.',
    scope: ['Financial Institution Architecture', 'Security Zoning', 'Facade Execution'],
    layout: 'standard',
    pdfPages: 'Page 25',
  },
  {
    id: 'mosque-architecture',
    index: '16',
    title: 'Mosque Architecture',
    subtitle: 'Sacred Geometry, Jaali Screens & Sanctuary Court',
    location: 'Pakistan',
    disciplines: ['Architecture', 'Construction'],
    sector: 'Institutional & Civic',
    coverImage: '/assets/portfolio/p27_01.jpg',
    gallery: [
      {
        src: '/assets/portfolio/p27_01.jpg',
        caption: 'Contemporary mosque elevation with pointed arches, latticework screens, and gilded finial.',
      },
      {
        src: '/assets/portfolio/p27_02.jpg',
        caption: 'Side arcade and geometric stone-and-timber calligraphy detail.',
      },
      {
        src: '/assets/portfolio/p27_03.jpg',
        caption: 'Full panoramic approach across landscaped prayer forecourt.',
      },
      {
        src: '/assets/portfolio/p28_01.jpg',
        caption: 'Alternate mosque sanctuary massing and minaret silhouette.',
      },
      {
        src: '/assets/portfolio/p28_02.jpg',
        caption: 'Entrance portal detail with carved geometric arabesque.',
      },
    ],
    summary:
      'Serene contemporary mosque architecture that honors sacred Islamic proportions through clean white masonry, intricate Mashrabiya latticework, sunlit archways, and a slender minaret.',
    scope: ['Sacred Architecture', 'Geometric Jaali Detailing', 'Landscape Forecourt'],
    layout: 'feature-wide',
    pdfPages: 'Pages 27–28',
  },
  {
    id: 'multipurpose-hall',
    index: '17',
    title: 'Multipurpose Hall',
    subtitle: 'Travertine Civic Pavilion & Event Venue',
    location: 'Pakistan',
    disciplines: ['Architecture', 'Construction'],
    sector: 'Institutional & Civic',
    coverImage: '/assets/portfolio/p30_01.jpg',
    gallery: [
      {
        src: '/assets/portfolio/p30_01.jpg',
        caption: 'Travertine stone portal crowned by dark coffered steel canopy and cascading planters.',
      },
      {
        src: '/assets/portfolio/p30_02.jpg',
        caption: 'Evening facade glow and perimeter colonnade.',
      },
      {
        src: '/assets/portfolio/p29_01.jpg',
        caption: 'Multipurpose Hall Series I: grand entry plaza and acoustic envelope.',
      },
      {
        src: '/assets/portfolio/p29_02.jpg',
        caption: 'Side architectural elevation and guest drop-off court.',
      },
      {
        src: '/assets/portfolio/p29_03.jpg',
        caption: 'Interior-exterior threshold lighting study.',
      },
    ],
    summary:
      'Monumental travertine stone walls paired with coffered charcoal canopies, vertical light slits, and lush elevated planter ledges create an unforgettable civic and banquet venue.',
    scope: ['Long-Span Hall Architecture', 'Travertine Stone Cladding', 'Acoustic & Lighting'],
    layout: 'standard',
    pdfPages: 'Pages 29–30',
  },
  {
    id: 'car-showroom',
    index: '18',
    title: 'Car Showroom',
    subtitle: 'High-Visibility Automotive Gallery',
    location: 'Pakistan',
    disciplines: ['Architecture', 'Construction'],
    sector: 'Commercial',
    coverImage: '/assets/portfolio/p31_01.jpg',
    gallery: [
      {
        src: '/assets/portfolio/p31_01.jpg',
        caption: 'Frameless double-height showroom glazing for unobstructed vehicle display.',
      },
      {
        src: '/assets/portfolio/p31_02.jpg',
        caption: 'Corner sculptural canopy and brand tower detail.',
      },
    ],
    summary:
      'A sleek automotive gallery crafted around column-free display spans, high-transmission curtain glass, and dramatic cantilevered rooflines.',
    scope: ['Automotive Retail Architecture', 'Long-Span Steel Canopy', 'Showroom Lighting'],
    layout: 'square',
    pdfPages: 'Page 31',
  },
  {
    id: 'showroom-interior',
    index: '19',
    title: 'Showroom Interior',
    subtitle: 'Curated Retail Exhibition Environment',
    location: 'Pakistan',
    disciplines: ['Interior Design', 'Construction'],
    sector: 'Interior Spaces',
    coverImage: '/assets/portfolio/p33_01.jpg',
    gallery: [
      {
        src: '/assets/portfolio/p33_01.jpg',
        caption: 'Architectural display bays, recessed ceiling tracks, and stone flooring.',
      },
      {
        src: '/assets/portfolio/p33_02.jpg',
        caption: 'Customer consultation lounge and feature reception backdrop.',
      },
    ],
    summary:
      'Refined interior architecture for flagship product showrooms, guiding visitor circulation through rhythmic display plinths and calibrated gallery lighting.',
    scope: ['Retail Interior Design', 'Custom Display Millwork', 'Lighting Design'],
    layout: 'standard',
    pdfPages: 'Page 33',
  },
  {
    id: 'bank-interior-ubl',
    index: '20',
    title: 'Bank Interior — UBL',
    subtitle: 'United Bank Limited Branch Experience',
    location: 'United Bank Limited',
    disciplines: ['Interior Design', 'Construction'],
    sector: 'Interior Spaces',
    coverImage: '/assets/portfolio/p34_02.jpg',
    gallery: [
      {
        src: '/assets/portfolio/p34_02.jpg',
        caption: 'UBL banking hall featuring illuminated ceiling coves and streamlined teller stations.',
      },
      {
        src: '/assets/portfolio/p34_01.jpg',
        caption: 'Customer waiting lounge and relationship manager cubicles.',
      },
      {
        src: '/assets/portfolio/p34_03.jpg',
        caption: 'Executive consultation suite and acoustic glass partitioning.',
      },
    ],
    summary:
      'A crisp corporate banking interior for United Bank Limited (UBL), balancing brand identity, acoustic privacy, and frictionless customer flow.',
    scope: ['Corporate Banking Interiors', 'Acoustic Partitions', 'Turnkey Fit-Out'],
    layout: 'feature-wide',
    pdfPages: 'Page 34',
  },
  {
    id: 'office-interior-wil',
    index: '21',
    title: 'Office Interior — Wah Industries (WIL)',
    subtitle: 'Executive & Administrative Headquarters',
    location: 'Wah Industries Limited',
    disciplines: ['Interior Design', 'Construction'],
    sector: 'Interior Spaces',
    coverImage: '/assets/portfolio/p35_01.jpg',
    gallery: [
      {
        src: '/assets/portfolio/p35_01.jpg',
        caption: 'Executive workspace with warm wood paneling and structured ceiling geometry.',
      },
      {
        src: '/assets/portfolio/p35_02.jpg',
        caption: 'Boardroom and leadership suite.',
      },
      {
        src: '/assets/portfolio/p35_03.jpg',
        caption: 'Reception lobby and corridor detailing.',
      },
    ],
    summary:
      'Dignified corporate office interiors for Wah Industries Limited (WIL), pairing warm timber joinery, understated neutral palettes, and bespoke boardroom acoustics.',
    scope: ['Executive Office Design', 'Boardroom Millwork', 'Fit-Out Execution'],
    layout: 'standard',
    pdfPages: 'Page 35',
  },
  {
    id: 'office-interior-pak-saudi',
    index: '22',
    title: 'Office Interior — Pak Saudi Towers',
    subtitle: 'High-Rise Corporate Suite',
    location: 'Pak Saudi Towers',
    disciplines: ['Interior Design', 'Construction'],
    sector: 'Interior Spaces',
    coverImage: '/assets/portfolio/p36_02.jpg',
    gallery: [
      {
        src: '/assets/portfolio/p36_02.jpg',
        caption: 'Open-plan workspace and glazed executive cabins inside Pak Saudi Towers.',
      },
      {
        src: '/assets/portfolio/p36_01.jpg',
        caption: 'Collaborative meeting zone and geometric ceiling lighting.',
      },
      {
        src: '/assets/portfolio/p36_03.jpg',
        caption: 'Executive desk suite and bespoke storage wall.',
      },
    ],
    summary:
      'Tailored corporate workspace within Pak Saudi Towers engineered for natural daylight penetration across glass-fronted executive offices and open collaborative zones.',
    scope: ['Corporate Interior Architecture', 'Glazed Partition Systems', 'MEP & Lighting'],
    layout: 'standard',
    pdfPages: 'Page 36',
  },
  {
    id: 'office-interior-rcci',
    index: '23',
    title: 'Office Interior — RCCI',
    subtitle: 'Rawalpindi Chamber of Commerce & Industry',
    location: 'Rawalpindi (RCCI)',
    disciplines: ['Interior Design', 'Construction'],
    sector: 'Interior Spaces',
    coverImage: '/assets/portfolio/p37_01.png',
    gallery: [
      {
        src: '/assets/portfolio/p37_01.png',
        caption: 'RCCI institutional chamber hall and leadership gallery.',
      },
      {
        src: '/assets/portfolio/p37_02.png',
        caption: 'Conference and member reception suite.',
      },
    ],
    summary:
      'Prestigious institutional interior design for the Rawalpindi Chamber of Commerce and Industry (RCCI), creating an authoritative setting for civic leadership and commerce.',
    scope: ['Institutional Interiors', 'Conference Hall Design', 'Custom Joinery'],
    layout: 'square',
    pdfPages: 'Page 37',
  },
  {
    id: 'office-interior-gulf-alliance',
    index: '24',
    title: 'Office Interior — Gulf Alliance',
    subtitle: 'Gulf Alliance Builders & Developers HQ',
    location: 'Gulf Alliance HQ',
    disciplines: ['Interior Design', 'Construction'],
    sector: 'Interior Spaces',
    coverImage: '/assets/portfolio/p38_01.jpg',
    gallery: [
      {
        src: '/assets/portfolio/p38_01.jpg',
        caption: 'Herringbone timber floor, patterned acoustic glass, and collaborative studio desks.',
      },
      {
        src: '/assets/portfolio/p38_02.jpg',
        caption: 'Executive lounge seating with warm terracotta accents and pendant lighting.',
      },
      {
        src: '/assets/portfolio/p38_03.jpg',
        caption: 'Architectural workstation zone overlooking glazed facade.',
      },
    ],
    summary:
      'A dynamic, design-forward workplace for Gulf Alliance Builders and Developers featuring bespoke frosted glass graphics, warm wood portals, and curated lounge zones.',
    scope: ['Studio Workplace Design', 'Custom Glass Graphics', 'Furniture & Lighting'],
    layout: 'standard',
    pdfPages: 'Page 38',
  },
  {
    id: 'modern-residential-interiors',
    index: '25',
    title: 'Modern Residential Interiors',
    subtitle: 'Contemporary Living, Dining & Master Suites',
    location: 'Private Residences',
    disciplines: ['Interior Design', 'Construction'],
    sector: 'Interior Spaces',
    coverImage: '/assets/portfolio/p41_02.jpg',
    gallery: [
      {
        src: '/assets/portfolio/p41_02.jpg',
        caption: 'Double-suite living and formal dining framed by arched steel-glass doors.',
      },
      {
        src: '/assets/portfolio/p40_02.jpg',
        caption: 'Warm taupe media lounge with recessed linear hearth and fluted glass screens.',
      },
      {
        src: '/assets/portfolio/p43_02.jpg',
        caption: 'Master bedroom suite with brass-inlaid suede paneling and bespoke mouldings.',
      },
      {
        src: '/assets/portfolio/p39_01.jpg',
        caption: 'Double-height modern interior study with sculptural lighting.',
      },
      {
        src: '/assets/portfolio/p39_02.jpg',
        caption: 'Contemporary staircase and feature wall elevation.',
      },
      {
        src: '/assets/portfolio/p40_01.jpg',
        caption: 'Media lounge and brass divider screen detail.',
      },
      {
        src: '/assets/portfolio/p40_03.jpg',
        caption: 'Dining alcove with marble feature wall.',
      },
      {
        src: '/assets/portfolio/p41_01.jpg',
        caption: 'Modern formal sitting salon with veined marble flooring.',
      },
      {
        src: '/assets/portfolio/p42_02.jpg',
        caption: 'Contemporary kitchen and open-plan family living.',
      },
      {
        src: '/assets/portfolio/p43_01.jpg',
        caption: 'Bedroom seating corner with warm indirect cove illumination.',
      },
    ],
    summary:
      'Refined modern residential interiors spanning formal salons, dining galleries, and tranquil master suites — unified by bookmatched marble, fluted brass partitions, and architectural cove lighting.',
    scope: ['Full Residential Interiors', 'Bespoke Furniture & Joinery', 'Architectural Lighting'],
    layout: 'feature-wide',
    pdfPages: 'Pages 39–43',
  },
  {
    id: 'classical-residential-interiors',
    index: '26',
    title: 'Classical Residential Interiors',
    subtitle: 'Timeless Mouldings, Coffered Ceilings & Grand Salons',
    location: 'Private Estates',
    disciplines: ['Interior Design', 'Construction'],
    sector: 'Interior Spaces',
    coverImage: '/assets/portfolio/p44_02.jpg',
    gallery: [
      {
        src: '/assets/portfolio/p44_02.jpg',
        caption: 'Classical formal drawing room with ornate wall panelling and crystal chandelier.',
      },
      {
        src: '/assets/portfolio/p44_01.jpg',
        caption: 'Symmetrical classical lounge elevation and fireplace surround.',
      },
      {
        src: '/assets/portfolio/p44_03.jpg',
        caption: 'Detailed wainscot moulding and drapery framing.',
      },
      {
        src: '/assets/portfolio/p45_01.jpg',
        caption: 'Classical dining salon with gilded trims and marble inlay.',
      },
      {
        src: '/assets/portfolio/p45_02.jpg',
        caption: 'Double-height classical foyer and grand staircase.',
      },
      {
        src: '/assets/portfolio/p45_03.jpg',
        caption: 'Classical bedroom suite with upholstered headboard wall.',
      },
    ],
    summary:
      'Grand classical residential interiors celebrating timeless symmetry, hand-profiled wall panelling, natural stone inlays, and stately chandelier compositions.',
    scope: ['Classical Interior Architecture', 'Artisanal Mouldings', 'Turnkey Finishing'],
    layout: 'standard',
    pdfPages: 'Pages 44–45',
  },
  {
    id: 'washroom-interiors',
    index: '27',
    title: 'Washroom Interiors',
    subtitle: 'Spa-Grade Stone & Brushed Brass Suites',
    location: 'Residential & Hospitality',
    disciplines: ['Interior Design', 'Construction'],
    sector: 'Interior Spaces',
    coverImage: '/assets/portfolio/p46_01.jpg',
    gallery: [
      {
        src: '/assets/portfolio/p46_01.jpg',
        caption: 'Monolithic stone vanity with backlit mirror and concealed shower niche.',
      },
      {
        src: '/assets/portfolio/p46_02.jpg',
        caption: 'Marble slab cladding and frameless glass wet-zone enclosure.',
      },
      {
        src: '/assets/portfolio/p46_03.jpg',
        caption: 'Warm architectural sconce lighting and custom floating vanity.',
      },
    ],
    summary:
      'Spa-inspired washroom suites sculpted in large-format veined marble, fluted vanity cabinetry, frameless glass enclosures, and warm indirect lighting.',
    scope: ['Wet-Area Detailing', 'Custom Stone Vanities', 'Sanitary & Lighting Spec'],
    layout: 'feature-tall',
    pdfPages: 'Pages 46–47',
  },
  {
    id: 'isometric-views',
    index: '28',
    title: 'Isometric Spatial Views',
    subtitle: '3D Cutaway Apartment & Floor-Plan Visualization',
    location: 'Spatial Planning',
    disciplines: ['Architecture', 'Interior Design'],
    sector: 'Residential',
    coverImage: '/assets/portfolio/p48_01.jpg',
    gallery: [
      {
        src: '/assets/portfolio/p48_01.jpg',
        caption: '1-Bed Apartment isometric cutaway illustrating living, kitchen, bedroom, and bath flow.',
      },
      {
        src: '/assets/portfolio/p48_02.jpg',
        caption: 'Alternate apartment layout isometric study showing circulation and daylight axes.',
      },
      {
        src: '/assets/portfolio/p48_03.jpg',
        caption: 'Detailed spatial furnishing and material zoning isometric view.',
      },
    ],
    summary:
      'Precision 3D isometric cutaway studies allowing clients and developers to evaluate spatial proportions, circulation, and interior furnishing before construction begins.',
    scope: ['3D Spatial Modeling', 'Unit Layout Optimization', 'Material Zoning'],
    layout: 'standard',
    pdfPages: 'Page 48',
  },
];
