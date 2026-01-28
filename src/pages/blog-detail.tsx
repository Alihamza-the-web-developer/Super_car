import { useEffect, useState } from "react";
import { useParams } from "wouter";
import Navbar from "../components/navbar";
import Footer from "../components/footer";

interface BlogPostDetail {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  image: string;
  date: string;
  readTime: string;
  category: string;
  author?: string;
  specifications?: string[];
  content: {
    introduction: string;
    sections: {
      title: string;
      content: string;
    }[];
    conclusion: string;
  };
}

// Sample detailed blog post data
const blogPostsDetails: Record<string, BlogPostDetail> = {
  "lincoln-continental-sedan": {
    id: 1,
    slug: "lincoln-continental-sedan",
    title: "Lincoln Continental Sedan: Executive Travel Redefined",
    subtitle: "The Ultimate Luxury Experience for Business Leaders",
    image: "/icons/continental-sedan.jpg",
    date: "December 15, 2024",
    readTime: "8 min read",
    category: "Fleet",
    content: {
      introduction: "The world of executive travel demands more than just a car. It requires a statement, a symbol of power, prestige, and perfection. The Lincoln Continental Sedan: Executive Travel Edition stands as one of the finest examples of modern automotive luxury. Designed for leaders, innovators, and those who value sophistication, the Continental embodies everything an executive desires: timeless design, unmatched comfort, advanced technology, and powerful performance.",
      sections: [
        {
          title: "A Legacy of Prestige",
          content: "For decades, the Lincoln Continental has been associated with American luxury. From its early models admired by presidents to its modern-day reinvention, the Continental has always stood for elegance. Today, the Executive Travel Sedan continues that tradition by offering features designed for the modern business traveler who values time, comfort, and status."
        },
        {
          title: "Exterior Design: Commanding Presence",
          content: "The first impression matters, and the Lincoln Continental knows how to capture attention. Its sculpted body, wide stance, and signature grille create a commanding presence on any road. Smooth lines flow seamlessly across the sedan, balancing strength with elegance. Chrome accents, sleek LED lighting, and polished alloy wheels complete a look that says one thing: authority.\n\nWhether arriving at a corporate meeting, a luxury hotel, or an airport terminal, the Lincoln Continental makes its passengers feel distinguished before even stepping out of the car."
        },
        {
          title: "Interior: A Private Executive Lounge",
          content: "Step inside, and the Continental transforms into a mobile executive office. The spacious cabin is designed with premium leather seating, wood accents, and ambient lighting that creates an atmosphere of exclusivity. Each detail is carefully crafted to ensure the highest level of comfort and sophistication.\n\n• Perfect Position Seats with 30-way adjustments and massage functions\n• Rear Executive Package with reclining seats and entertainment controls\n• Tri-zone climate control for personalized comfort\n• Acoustic glass for a whisper-quiet ride\n\nFor executives who spend hours on the road, the interior of the Continental feels less like a car and more like a luxury lounge."
        },
        {
          title: "Technology: Innovation at Your Fingertips",
          content: "The Lincoln Continental Executive Travel Sedan integrates cutting-edge technology to keep passengers connected and in control.\n\n• SYNC® 3 infotainment system with Apple CarPlay and Android Auto\n• Wireless charging pad for smartphones\n• Premium Revel® Audio System with 19 speakers for an immersive sound experience\n• Lincoln Way® app for remote vehicle access and scheduling\n\nBusiness leaders can work efficiently on the move, enjoying seamless connectivity while still experiencing ultimate comfort."
        },
        {
          title: "Performance: Power Meets Elegance",
          content: "A luxury sedan must not only look powerful but also drive with confidence. The Continental comes with a range of engine options, including a 3.0L Twin-Turbocharged V6 producing up to 400 horsepower.\n\nCombined with intelligent all-wheel drive, this car delivers smooth handling, quick acceleration, and effortless cruising—perfect for both city streets and highways. The advanced suspension system ensures every journey feels controlled and refined, no matter the road conditions."
        },
        {
          title: "Safety: Confidence for Every Mile",
          content: "Executives need peace of mind while traveling, and Lincoln delivers with advanced safety systems.\n\n• Adaptive Cruise Control with Stop-and-Go\n• Pre-Collision Assist with Pedestrian Detection\n• Lane-Keeping System\n• 360-degree camera with split-view display\n• Enhanced Active Park Assist\n\nThese features allow the driver to focus on the journey while ensuring maximum protection for every passenger."
        },
        {
          title: "Executive Travel Advantage",
          content: "Why is the Lincoln Continental the ultimate car for executive travel?\n\n• Prestige: A luxury statement vehicle.\n• Comfort: Business-class seating and amenities.\n• Technology: Stay connected on the move.\n• Reliability: Built for daily executive use.\n• Elegance: Perfect for making professional impressions.\n\nFrom corporate executives to luxury transport services, this sedan provides the ideal balance of style, function, and comfort."
        },
        {
          title: "Comparison With Competitors",
          content: "While European brands like Mercedes-Benz S-Class or BMW 7 Series dominate luxury sedans, the Lincoln Continental offers something different—American luxury with a classic touch. It combines modern features with a heritage of prestige, making it an excellent alternative for those seeking uniqueness in the executive travel segment."
        },
        {
          title: "Customer Experience: Designed for Leaders",
          content: "The Lincoln brand doesn't just sell cars; it delivers an ownership experience. With services like Lincoln Black Label Membership, customers receive curated themes, complimentary car washes, and premium service pickup & delivery. For executives, this means saving time while enjoying personalized luxury."
        }
      ],
      conclusion: "The Lincoln Continental Sedan: Executive Travel Edition is more than just transportation—it is a statement of sophistication. Designed for those who demand the best, it combines timeless elegance with modern technology to create an unparalleled executive travel experience. When you choose the Continental, you're not just selecting a vehicle; you're embracing a legacy of luxury that continues to set the standard for executive transportation."
    }
  },
  "mercedes-benz-s550": {
    id: 3,
    slug: "mercedes-benz-s550",
    title: "Mercedes-Benz S-550: Ultimate Luxury",
    subtitle: "The Global Benchmark in Automotive Excellence",
    image: "/icons/mercedz-sedan.jpg",
    date: "December 5, 2024",
    readTime: "10 min read",
    category: "Fleet",
    content: {
      introduction: "When the world thinks of ultimate automotive luxury, one name rises above all others: Mercedes-Benz S-Class. For decades, the S-Class has been the global benchmark in luxury sedans, and among its lineup, the Mercedes-Benz S-550 shines as a true masterpiece of engineering, comfort, and prestige.\n\nThe S-550 is more than just a car. It is a statement of status, success, and sophistication. Whether chauffeured or self-driven, it embodies what Mercedes-Benz has always promised: \"The Best or Nothing.\"",
      sections: [
        {
          title: "The Legacy of the S-Class",
          content: "The S-Class has always been the flagship sedan for Mercedes-Benz, dating back to the 1950s. It has introduced countless innovations to the world:\n\n• Airbags first debuted in an S-Class.\n\n• ABS braking systems were perfected in the S-Class.\n\n• Luxury ride control and cutting-edge safety tech were pioneered here before any other vehicle.\n\nThe S-550 continues this heritage, blending traditional German craftsmanship with modern luxury engineering. Owning or riding in one means being part of a tradition that has shaped luxury travel for over half a century."
        },
        {
          title: "Exterior Design: A Statement of Elegance",
          content: "The S-550's design is both commanding and graceful. Its sleek silhouette communicates authority, while its flowing lines express elegance.\n\nKey exterior highlights include:\n\n• Signature Mercedes-Benz grille with chrome accents.\n\n• LED Intelligent Light System that adapts to driving conditions.\n\n• Elegant long-wheelbase proportions for greater passenger comfort.\n\n• Polished alloy wheels that reinforce prestige.\n\nEvery detail, from the sculpted body panels to the chrome-finished exhaust tips, is designed to announce presence without shouting—the mark of true luxury."
        },
        {
          title: "Interior: The Ultimate Luxury Lounge",
          content: "Stepping into the Mercedes-Benz S-550 is like entering a five-star suite on wheels. The cabin is meticulously crafted to blend comfort, technology, and luxury into one seamless experience.\n\n• Premium Nappa leather upholstery wraps every seat.\n\n• Hand-finished wood and aluminum trims accent the cabin.\n\n• Ambient lighting with 64 customizable colors sets the mood.\n\n• Power-adjustable, heated, and ventilated seats with massage functions.\n\n• Rear executive seating package with reclining seats and footrests.\n\nThe S-550 interior is more than just a space—it is a private sanctuary designed to refresh and inspire executives, celebrities, and world leaders."
        },
        {
          title: "Technology: Innovation at Your Fingertips",
          content: "The S-Class has always been a technology leader, and the S-550 is no exception.\n\n• COMAND® infotainment system with dual high-resolution screens.\n\n• Burmester® surround sound system delivering concert-level audio.\n\n• Touch-sensitive steering wheel controls for effortless navigation.\n\n• Voice-activated assistant for hands-free control.\n\n• Wireless charging and multiple USB-C ports for connectivity.\n\n• Rear-seat entertainment system for passengers.\n\nEvery function is designed around effortless luxury, ensuring passengers remain productive and entertained on every journey."
        },
        {
          title: "Performance: Power Meets Refinement",
          content: "Beneath its elegant exterior, the S-550 hides an engine that delivers both performance and smoothness.\n\n• 4.7L V8 Biturbo engine producing 449 horsepower.\n\n• 9G-TRONIC automatic transmission for seamless gear shifts.\n\n• AIRMATIC® adaptive suspension that glides over any road.\n\n• 0-60 mph in under 5 seconds, proving that luxury can also be exhilarating.\n\n• Drive modes including Comfort, Sport, and Eco for customizable performance.\n\nThe result? A driving experience that is as relaxing as it is thrilling. Whether driven by a chauffeur or by the owner themselves, the S-550 ensures every ride feels effortless."
        },
        {
          title: "Safety: The Benchmark of Protection",
          content: "The Mercedes-Benz S-550 is not only about comfort—it is about peace of mind. It is equipped with some of the most advanced safety systems in the world:\n\n• PRE-SAFE® system that prepares the car for potential collisions.\n\n• Active Lane Keeping Assist for highway confidence.\n\n• Blind Spot Assist for safe lane changes.\n\n• Adaptive Cruise Control (DISTRONIC® Plus) for semi-autonomous driving.\n\n• 360-degree surround-view camera for parking and maneuvering.\n\n• Night View Assist® Plus for safer night driving.\n\nThese systems allow drivers and passengers to feel secure at all times, reinforcing the S-Class as the global leader in safety luxury sedans."
        },
        {
          title: "The S-550 Experience: Beyond Transportation",
          content: "What truly sets the S-550 apart is not just its features, but the holistic experience it provides:\n\n• Whisper-quiet cabin that isolates passengers from the outside world\n\n• Air balance package with fragrance and ionization for pristine air quality\n\n• Magic Body Control that scans the road ahead and adjusts suspension accordingly\n\n• Energizing Comfort Control that coordinates climate, fragrance, lighting, and massage functions\n\n• Chauffeur package with special front passenger seat adjustments for maximum rear legroom\n\nThe S-550 doesn't just transport you—it transforms your journey into an experience of absolute luxury."
        },
        {
          title: "Global Status Symbol",
          content: "The Mercedes-Benz S-550 has earned its place as the vehicle of choice for:\n\n• Heads of state and diplomats\n\n• Fortune 500 executives\n\n• Celebrities and cultural icons\n\n• Luxury hotels and VIP services\n\nIts universal recognition as the pinnacle of automotive luxury makes it the perfect statement vehicle for those who have achieved the highest levels of success."
        },
        {
          title: "Customization: Personal Luxury",
          content: "Each S-550 can be tailored to the owner's exact preferences:\n\n• Exclusive designo® paint finishes\n\n• Multiple interior color schemes and trim options\n\n• Bespoke entertainment and connectivity packages\n\n• Executive rear seat configurations\n\n• Advanced driver assistance packages\n\nThis level of personalization ensures that each S-550 is as unique as its owner, reflecting individual taste and requirements."
        },
        {
          title: "The Mercedes-Benz Ownership Experience",
          content: "Owning an S-550 extends beyond the vehicle itself:\n\n• 24/7 Roadside Assistance\n\n• White-glove service experience with loaner vehicles\n\n• Mercedes me connect® app for remote vehicle control and monitoring\n\n• Exclusive owner events and experiences\n\n• Dedicated concierge services\n\nMercedes-Benz understands that true luxury is about comprehensive care and attention to every detail of the ownership journey."
        },
        {
          title: "Environmental Responsibility",
          content: "Despite its focus on luxury and performance, the S-550 also incorporates advanced environmental technologies:\n\n• ECO Start/Stop system for reduced emissions in traffic\n\n• Intelligent lightweight construction using aluminum and high-strength steel\n\n• Aerodynamic design for improved fuel efficiency\n\n• Energy recovery systems during braking\n\n• Hybrid options available in the S-Class lineup\n\nThis commitment to sustainability demonstrates that luxury and environmental responsibility can coexist harmoniously."
        },
        {
          title: "The Future of Luxury Mobility",
          content: "The S-550 offers a glimpse into the future of luxury transportation:\n\n• Semi-autonomous driving capabilities that continue to evolve\n\n• Connected car technologies that integrate with smart homes and personal devices\n\n• Biometric monitoring for personalized comfort settings\n\n• Augmented reality navigation displays\n\n• Continuous over-the-air updates to enhance vehicle capabilities\n\nAs technology advances, the S-Class remains at the forefront, setting new standards for what luxury mobility can be."
        }
      ],
      conclusion: "The Mercedes-Benz S-550 represents the pinnacle of automotive luxury—a perfect synthesis of engineering excellence, comfort innovation, and status. It continues the S-Class tradition of defining luxury for the entire industry, combining timeless elegance with cutting-edge technology. For those who accept nothing less than the absolute best in their transportation, the S-550 remains the definitive choice—a rolling masterpiece that transforms every journey into an experience of unparalleled luxury and refinement."
    }
  },
  "lincoln-mkt-sedan": {
    id: 2,
    title: "Lincoln MKT Sedan: Business Class Excellence",
    subtitle: "Redefining Professional Transportation for Modern Executives",
    slug: "lincoln-mkt-sedan",
    author: "Black Car Service",
    date: "December 10, 2024",
    readTime: "9 min read",
    category: "Fleet",
    image: "/icons/mkt-sedan.jpg",
    content: {
      introduction: "In the world of modern executive travel, certain vehicles are designed not just to move passengers from one point to another, but to deliver an experience of refined luxury, technology, and comfort. The Lincoln MKT Sedan: Business Class Excellence Edition is a shining example of this philosophy. Built for corporate leaders, luxury chauffeurs, and professionals who expect nothing less than first-class travel, the MKT redefines what business class feels like on the road.",
      sections: [
        {
          title: "The Heritage of the Lincoln MKT",
          content: "The Lincoln MKT was introduced as a premium crossover-style luxury sedan that catered to both families and professional clients. Over the years, it found a unique place in the executive transportation market, often used by limousine services, luxury hotels, and corporate fleets.\n\nWhy? Because the MKT offers something few vehicles in its class can:\n\n• Spacious interiors designed for multiple passengers.\n• Luxury finishes that rival traditional sedans.\n• Reliability that professional chauffeurs demand.\n• Business-class features that elevate every trip.\n\nThe Business Class Excellence edition takes these strengths further, tailoring them specifically for those who view travel as an extension of work and lifestyle."
        },
        {
          title: "Exterior Design: A Statement of Authority",
          content: "Every journey begins with presence, and the Lincoln MKT delivers it flawlessly. With its signature split-wing grille, muscular stance, and smooth body lines, it commands attention on the road. The design is bold yet refined, modern yet classic—a balance that appeals to both executives and chauffeurs.\n\nKey highlights include:\n\n• Sleek LED headlights for a sharp, modern look.\n• Panoramic glass roof option for a sense of openness.\n• Chrome accents for an elegant touch.\n• 20-inch premium wheels that reinforce its status.\n\nArriving in an MKT instantly signals professionalism and prestige, making it the perfect vehicle for business-class journeys."
        },
        {
          title: "Interior: Business Class Redefined",
          content: "Step inside the Lincoln MKT, and you'll immediately understand why it is known as Business Class Excellence. The cabin is designed around comfort, technology, and premium convenience.\n\n• Premium leather seats with heating, cooling, and massage functions.\n• Spacious second-row seating, offering limousine-like legroom.\n• Third-row option, making it versatile for business groups.\n• Tri-zone climate control for individual comfort.\n• Acoustic-laminated glass ensuring a quiet, distraction-free cabin.\n\n<img src=\"/icons/mkt-interior.jpg\" alt=\"Lincoln MKT Interior\" className=\"w-full h-auto rounded-lg shadow-lg my-6\" />\n\nPassengers can relax, work, or even take business calls in comfort, turning every trip into a mobile executive office."
        },
        {
          title: "Technology: Connectivity for Professionals",
          content: "The Lincoln MKT understands that business doesn't stop when you're on the move. It is equipped with advanced connectivity features designed for executives:\n\n• SYNC® 3 infotainment system with voice commands.\n• Apple CarPlay® and Android Auto™ integration.\n• Built-in navigation system for reliable route planning.\n• Premium THX® II Certified Audio System with surround sound.\n• Wi-Fi hotspot availability for connected travel.\n• Rear-seat entertainment screens for passenger productivity or leisure.\n\nWhether it's checking emails, running a presentation, or simply relaxing with music, the Lincoln MKT creates a business-class travel environment."
        },
        {
          title: "Performance: Smooth and Commanding",
          content: "Behind its luxury image, the MKT is powered by performance that inspires confidence.\n\n• 3.5L Twin-Turbocharged EcoBoost® V6 engine with 365 horsepower.\n• Intelligent All-Wheel Drive (AWD) for stability in all conditions.\n• 6-speed SelectShift® automatic transmission for smooth gear changes.\n• Adaptive suspension for refined ride quality.\n\nThe result is a drive that feels effortless, controlled, and elegant—exactly what an executive-class sedan should deliver."
        },
        {
          title: "Safety: Peace of Mind for Business Travel",
          content: "Safety is not just a feature; it's a priority for executive vehicles. The Lincoln MKT comes with advanced driver-assist technologies that ensure every trip is secure.\n\n• Adaptive Cruise Control for stress-free highway driving.\n• Collision Warning with Brake Support for emergency situations.\n• Blind Spot Information System (BLIS®) with cross-traffic alert.\n• Lane-Keeping System for focused driving.\n• Enhanced Park Assist with automatic steering.\n• Multiple airbags and reinforced safety cage.\n\nFor executives and corporate fleets, this means maximum confidence and trust in every ride."
        },
        {
          title: "Business Class Excellence: Why the MKT is Ideal",
          content: "What makes the Lincoln MKT Business Class Edition truly unique is how it bridges the gap between a luxury sedan and a premium crossover.\n\n• Perfect for chauffeured services – Many premium limousine companies choose the MKT for its comfort and space.\n• Executive-level features – From seating to entertainment, everything is designed for professionals.\n• Prestigious image – It looks powerful enough for corporate arrivals yet welcoming enough for personal travel.\n• Flexibility – Works as both a luxury family car and a business fleet vehicle.\n\nIn short, the Lincoln MKT offers airline business-class quality on four wheels."
        },
        {
          title: "Rivals & Comparisons",
          content: "When compared to its rivals, the Lincoln MKT holds its own with unique strengths:\n\n• Vs. Cadillac Escalade – The MKT is more discreet, ideal for professional business travel.\n• Vs. Mercedes-Benz GLS – The MKT emphasizes comfort and simplicity over sportiness.\n• Vs. BMW X7 – The MKT offers similar space but at a more accessible price point.\n\nFor business travelers and corporate fleets, the MKT represents an ideal balance of luxury, practicality, and value that few competitors can match."
        }
      ],
      conclusion: "The Lincoln MKT Sedan: Business Class Excellence Edition stands as a testament to Lincoln's understanding of what executive transportation should be. It's not just about getting from point A to point B—it's about making the journey itself a productive, comfortable, and prestigious experience. For businesses looking to provide top-tier transportation for executives or for professionals seeking a vehicle that matches their corporate status, the Lincoln MKT delivers business class excellence on every journey."
    }
  },
  "cadillac-escalade-suv": {
    id: 4,
    title: "Cadillac Escalade SUV: Premium Group Travel",
    subtitle: "Elevating Group Transportation to New Heights of Luxury",
    slug: "cadillac-escalade-suv",
    author: "Black Car Service",
    date: "December 8, 2024",
    readTime: "8 min read",
    category: "Fleet",
    image: "/icons/suv.jpg",
    content: {
      introduction: "When it comes to luxury SUVs designed for premium group travel, few names stand out like the Cadillac Escalade. Known worldwide for its bold presence, expansive interior, and cutting-edge technology, the Escalade has become the go-to choice for families, executives, and luxury transport services that demand space without compromising on style or comfort.\n\nThe Cadillac Escalade SUV: Premium Group Travel Edition is not just transportation—it's an experience. It blends the prestige of a luxury vehicle with the practicality of a group carrier, making it perfect for corporate outings, VIP transfers, family adventures, and chauffeur services.",
      sections: [
        {
          title: "A Legacy of Bold Luxury",
          content: "Introduced in 1999, the Escalade quickly became a cultural icon. From Hollywood red carpets to presidential fleets, it symbolized success and prestige. Over the years, it has evolved into a technologically advanced SUV that sets new benchmarks in group travel.\n\nKey elements of its legacy include:\n\n• Commanding presence in the luxury SUV market.\n• Trusted choice for executives and celebrities.\n• Innovation leader in SUV luxury design.\n• Spacious interiors perfect for groups and families.\n\nThe Escalade continues to embody Cadillac's philosophy of \"Dare Greatly\", offering grandeur for every journey."
        },
        {
          title: "Exterior Design: Power and Prestige",
          content: "The Escalade's exterior makes an immediate impression. With its massive grille, sharp lines, and modern lighting signature, it is both powerful and elegant.\n\nHighlights:\n\n• Full-size SUV stance that commands respect on the road.\n• Vertical LED headlights & taillights unique to Cadillac.\n• Polished chrome details that enhance premium styling.\n• 22-inch alloy wheels that reinforce luxury presence.\n• Hands-free power liftgate for convenience.\n\n<img src=\"/icons/escalade-exterior.jpg\" alt=\"Cadillac Escalade Exterior\" className=\"w-full h-auto rounded-lg shadow-lg my-6\" />\n\nArriving in an Escalade isn't just travel—it's making an entrance."
        },
        {
          title: "Interior: Spacious Luxury for Groups",
          content: "Step inside, and the Escalade transforms into a premium lounge for up to 7–8 passengers. The cabin is designed to deliver first-class comfort for every seat, not just the driver's.\n\n• Semi-Aniline leather seating surfaces for ultimate comfort.\n• Heated, ventilated, and massaging front seats.\n• Captain's chairs in the second row for executive feel.\n• Fold-flat third row with generous legroom.\n• Premium wood and aluminum accents throughout the cabin.\n• Panoramic sunroof for an open-air experience.\n\nWhether it's a business team en route to a conference or a family heading on vacation, the Escalade ensures every passenger feels like a VIP."
        },
        {
          title: "Technology: Designed for Connected Journeys",
          content: "In today's world, luxury isn't complete without connectivity. The Escalade integrates cutting-edge technology to keep groups entertained, informed, and productive.\n\n• Curved OLED display with 38 inches of total screen space.\n• Augmented reality navigation system.\n• AKG Studio Reference 36-speaker audio system for immersive sound.\n• Rear-seat entertainment screens for passenger engagement.\n• Wireless Apple CarPlay® and Android Auto™.\n• Built-in Wi-Fi hotspot for connected travel."
        },
        {
          title: "Performance: Power with Purpose",
          content: "The Escalade's performance capabilities ensure smooth, confident travel for groups of any size:\n\n• 6.2L V8 engine delivering 420 horsepower.\n• 10-speed automatic transmission for seamless power delivery.\n• Magnetic Ride Control for optimal comfort.\n• Air Ride Adaptive Suspension.\n• Independent rear suspension for improved handling.\n• Selectable drive modes for various conditions.\n\nThis combination of power and refinement means the Escalade can handle any group transportation scenario with ease."
        },
        {
          title: "Safety: Protection for All",
          content: "Group travel demands comprehensive safety features, and the Escalade delivers:\n\n• Standard automatic emergency braking.\n• HD surround vision cameras.\n• Rear camera mirror for enhanced visibility.\n• Lane departure warning and lane keep assist.\n• Adaptive cruise control with full stop/go.\n• Night vision for enhanced safety after dark.\n• Advanced airbag system protecting all three rows.\n\nEvery journey is backed by Cadillac's commitment to passenger protection."
        },
        {
          title: "Why the Escalade Excels at Premium Group Travel",
          content: "The Escalade's unique combination of features makes it ideal for group transportation:\n\n• Spacious interior that accommodates up to 8 passengers comfortably.\n• Flexible cargo space for luggage and equipment.\n• Easy entry and exit with power-deployable running boards.\n• Multiple USB ports and power outlets throughout.\n• Individual climate controls for passenger comfort.\n• Superior sound insulation for quiet conversations.\n\nThese features create an environment where groups can travel together while maintaining individual comfort and connectivity."
        },
        {
          title: "Rivals & Comparisons",
          content: "While the luxury SUV segment is competitive, the Escalade stands out:\n\n• Vs. Navigator: Larger digital displays and more advanced tech.\n• Vs. BMW X7: More interior space and stronger road presence.\n• Vs. Mercedes GLS: Better value for group transportation.\n\nThe Escalade consistently leads in features that matter for group travel, from passenger space to entertainment options."
        },
        {
          title: "The Ownership Experience",
          content: "Owning or operating an Escalade comes with premium benefits:\n\n• 4-year/50,000-mile warranty coverage.\n• Cadillac Premium Care maintenance.\n• 24/7 roadside assistance.\n• Connected vehicle services.\n• Regular software updates.\n• Dedicated concierge service.\n\nThese services ensure the Escalade remains a reliable choice for group transportation."
        },
        {
          title: "Frequently Asked Questions",
          content: "Common questions about the Escalade for group travel:\n\n• Passenger Capacity: Up to 8 passengers with standard configuration.\n• Luggage Space: 25.5 cubic feet behind third row, 72.9 behind second row.\n• Fuel Economy: EPA-estimated 14 city/19 highway mpg.\n• Entertainment: Multiple screens and connectivity options.\n• Accessibility: Power-deployable running boards and hands-free liftgate.\n• Maintenance: Regular service intervals at 7,500 miles."
        }
      ],
      conclusion: "The Cadillac Escalade SUV represents the perfect balance of luxury, space, and capability for premium group transportation. Its combination of bold styling, advanced technology, and passenger-focused amenities makes it an ideal choice for those who need to move groups without compromising on comfort or prestige. Whether it's corporate travel, family outings, or VIP transportation, the Escalade delivers an experience that's as impressive as it is practical."
    },
    specifications: [
      "6.2L V8 Engine with 420 Horsepower",
      "10-Speed Automatic Transmission",
      "Magnetic Ride Control Suspension",
      "Air Ride Adaptive Suspension",
      "38-inch Curved OLED Display System",
      "AKG Studio Reference 36-Speaker Audio",
      "Semi-Aniline Leather Seating",
      "Tri-Zone Automatic Climate Control",
      "Panoramic UltraView Sunroof",
      "Power-Deployable Running Boards",
      "Hands-Free Power Liftgate",
      "Super Cruise Driver Assistance Technology",
      "Night Vision System",
      "Rear Seat Entertainment System",
      "Wireless Device Charging"
    ]
  },
  "white-mkt-limo": {
    id: 5,
    title: "White MKT Limo: Elegant Group Transportation",
    subtitle: "The Perfect Blend of Style and Space for Special Occasions",
    slug: "white-mkt-limo",
    author: "Black Car Service",
    date: "December 5, 2024",
    readTime: "7 min read",
    category: "Fleet",
    image: "/icons/mkt-white-limo.jpg",
    content: {
      introduction: "The White Lincoln MKT Limousine stands as a symbol of elegance and sophistication in group transportation. Its pristine white exterior and meticulously crafted interior create the perfect setting for weddings, corporate events, and special celebrations. This isn't just a vehicle—it's a mobile venue that transforms every journey into a memorable experience.\n\nDesigned to accommodate 6-8 passengers in ultimate comfort, the White MKT Limo combines the timeless appeal of a white limousine with modern luxury amenities, making it the ideal choice for those seeking to make a statement with their arrival.",
      sections: [
        {
          title: "The Perfect Wedding Companion",
          content: "A white limousine has long been associated with weddings, and the MKT Limo elevates this tradition to new heights:\n\n• Spacious interior perfect for wedding dresses and formal wear.\n• Professional chauffeur service for a stress-free celebration.\n• Elegant white exterior that complements wedding photography.\n• Privacy partition for intimate moments.\n• Climate control for year-round comfort.\n\n<img src=\"/icons/mkt-white-limo-int.jpg\" alt=\"White MKT Limo Interior\" className=\"w-full h-auto rounded-lg shadow-lg my-6\" />\n\nEvery detail is designed to ensure your special day is as perfect as you've imagined."
        },
        {
          title: "Interior: A Celebration Space",
          content: "Step inside the White MKT Limo, and you'll find a meticulously designed interior that serves as a mobile celebration space:\n\n• Premium leather seating in elegant cream tones.\n• Ambient lighting system with multiple color options.\n• Entertainment center with high-end audio system.\n• Champagne cooler and glassware storage.\n• Panoramic moonroof for natural light.\n• Individual climate controls for passenger comfort.\n\nThe interior is specifically designed to create an atmosphere of celebration and luxury."
        },
        {
          title: "Technology & Entertainment",
          content: "Modern celebrations demand modern amenities, and the White MKT Limo delivers:\n\n• Advanced sound system with Bluetooth connectivity.\n• Multiple LCD screens for entertainment.\n• USB charging ports throughout the cabin.\n• Customizable ambient lighting controls.\n• Wi-Fi connectivity for sharing moments.\n• Touch-control panel for all functions.\n\nThese features ensure that your entertainment needs are met throughout the journey."
        },
        {
          title: "Perfect for Special Events",
          content: "Beyond weddings, the White MKT Limo excels at various special occasions:\n\n• Proms and graduations\n• Bachelor/bachelorette parties\n• Corporate events and celebrations\n• Anniversary celebrations\n• Quinceañeras and sweet sixteens\n• Wine tours and special outings\n\nIts versatility makes it the perfect choice for any event that calls for elegant group transportation."
        },
        {
          title: "Comfort & Luxury Features",
          content: "Every aspect of the White MKT Limo is designed for passenger comfort:\n\n• Plush leather seating with extra padding.\n• Extended legroom for comfortable movement.\n• Smooth air-ride suspension system.\n• Sound-insulated cabin for quiet conversations.\n• Privacy partition with intercom system.\n• Adjustable footrests and armrests.\n\nThese features ensure that every journey is as comfortable as it is memorable."
        },
        {
          title: "Professional Service",
          content: "Our White MKT Limo service includes:\n\n• Professional, uniformed chauffeurs.\n• Red carpet service upon request.\n• Punctual pickup and drop-off.\n• Customizable routes and schedules.\n• Special event coordination.\n• Attention to every detail.\n\nOur service standards ensure your special occasion runs smoothly from start to finish."
        },
        {
          title: "Safety & Reliability",
          content: "Safety is paramount in our White MKT Limo:\n\n• Regular maintenance and safety inspections.\n• Professional chauffeurs with extensive training.\n• Advanced braking and stability systems.\n• Emergency communication systems.\n• Comprehensive insurance coverage.\n• 24/7 dispatch support.\n\nYour safety and peace of mind are our top priorities."
        },
        {
          title: "Booking & Customization",
          content: "We make it easy to customize your White MKT Limo experience:\n\n• Online booking system for convenience.\n• Customizable decoration packages.\n• Flexible hourly rates.\n• Special event packages available.\n• Multiple payment options.\n• Dedicated event coordinator.\n\nWe work with you to ensure every detail meets your expectations."
        },
        {
          title: "The Celebration Experience",
          content: "What sets our White MKT Limo apart:\n\n• Grand entrance capabilities.\n• Photo-ready exterior and interior.\n• Celebration amenities included.\n• Space for up to 8 passengers.\n• Luggage space for special event items.\n• Professional coordination with event venues.\n\nEvery journey becomes part of your celebration story."
        },
        {
          title: "Frequently Asked Questions",
          content: "Common questions about our White MKT Limo service:\n\n• Capacity: Comfortably seats 6-8 passengers\n• Booking Requirements: Minimum 3-hour rental for special events\n• Amenities: All entertainment and comfort features included\n• Coverage Area: Available throughout the metropolitan area\n• Cancellation Policy: Flexible rescheduling options\n• Special Requests: Can be accommodated with advance notice"
        }
      ],
      conclusion: "The White MKT Limo represents the perfect marriage of elegance and functionality in group transportation. Whether it's for a wedding, prom, corporate event, or any special celebration, this vehicle provides the perfect setting for creating lasting memories. Its combination of sophisticated style, modern amenities, and professional service ensures that your special occasion transportation needs are met with the highest standards of luxury and comfort."
    },
    specifications: [
      "Extended Wheelbase for Extra Interior Space",
      "Premium White Exterior Finish",
      "Luxury Leather Interior Seating",
      "Advanced Entertainment System",
      "Custom Ambient Lighting",
      "Privacy Partition with Intercom",
      "Climate Control System",
      "Premium Sound System",
      "Multiple LCD Screens",
      "Champagne Cooler",
      "USB Charging Ports",
      "Wi-Fi Connectivity",
      "Panoramic Moonroof",
      "Red Carpet Service Available",
      "Professional Chauffeur Service"
    ]
  },
  "mkt-limo": {
    id: 6,
    title: "MKT Limo: Luxury Group Transportation Redefined",
    subtitle: "Where Sophistication Meets Spacious Comfort",
    slug: "mkt-limo",
    author: "Black Car Service",
    date: "December 6, 2024",
    readTime: "8 min read",
    category: "Fleet",
    image: "/icons/mkt-black-limo.jpg",
    content: {
      introduction: "The Lincoln MKT Limousine represents the pinnacle of group luxury transportation, offering an unmatched combination of style, space, and sophistication. This extended wheelbase vehicle has been meticulously crafted to provide an exceptional travel experience for groups of up to 8 passengers. Whether for corporate events, special celebrations, or luxury group travel, the MKT Limo sets a new standard in premium transportation.\n\n<img src=\"/icons/mkt-black-limo.jpg\" alt=\"MKT Limo Exterior\" className=\"w-full h-auto rounded-lg shadow-lg my-6\" />\n\nWith its distinctive design and comprehensive suite of luxury amenities, the MKT Limo transforms every journey into an occasion worth remembering.",
      sections: [
        {
          title: "Exterior Excellence",
          content: "The MKT Limo's exterior design makes a bold statement:\n\n• Sleek, aerodynamic profile\n• Extended wheelbase for maximum interior space\n• Signature Lincoln grille and styling\n• Privacy-tinted windows\n• LED exterior lighting\n• Chrome accents and finishing touches\n\n<img src=\"/icons/mkt-limo-ext.jpg\" alt=\"MKT Limo Exterior\" className=\"w-full h-auto rounded-lg shadow-lg my-6\" />\n\nEvery angle of the MKT Limo has been designed to exude luxury and presence."
        },
        {
          title: "Interior: The Ultimate in Luxury",
          content: "Step inside to discover a world of luxury:\n\n• Premium leather seating with custom stitching\n• Configurable ambient lighting system\n• Plush carpeting and premium trim\n• Extended legroom for maximum comfort\n• Privacy partition with communication system\n• Individual climate control zones\n\n<img src=\"/icons/mkt-black-limo-int.jpg\" alt=\"MKT Limo Interior\" className=\"w-full h-auto rounded-lg shadow-lg my-6\" />\n\nThe interior space has been maximized to provide both comfort and functionality."
        },
        {
          title: "Entertainment & Technology",
          content: "State-of-the-art entertainment features include:\n\n• High-end audio system with surround sound\n• Multiple LCD screens throughout the cabin\n• Bluetooth connectivity for personal devices\n• USB charging ports at every seat\n• Wi-Fi hotspot capability\n• Touch-screen control panel\n\nThese features ensure passengers stay connected and entertained throughout their journey."
        },
        {
          title: "Business & Corporate Travel",
          content: "Perfect for corporate transportation needs:\n\n• Mobile office capabilities\n• Conference calling setup\n• Work tables and power outlets\n• Professional chauffeur service\n• Corporate account management\n• Fleet coordination for large groups\n\nThe MKT Limo transforms travel time into productive business time."
        },
        {
          title: "Special Events & Celebrations",
          content: "Ideal for a wide range of special occasions:\n\n• Corporate events and galas\n• Casino trips and night out\n• Concert and sporting events\n• Bachelor/bachelorette parties\n• Airport transfers for groups\n• Special celebration packages\n\nWe customize the experience to match your event's requirements."
        },
        {
          title: "Comfort Features",
          content: "Every detail focused on passenger comfort:\n\n• Air-ride suspension system\n• Sound-insulated cabin\n• Reclining seats with massage function\n• Footrests and armrests\n• Refreshment storage\n• Reading lights and personal controls\n\nComfort is never compromised in the MKT Limo."
        },
        {
          title: "Professional Service",
          content: "Our service standards include:\n\n• Professional, experienced chauffeurs\n• 24/7 dispatch and support\n• Door-to-door service\n• Flight monitoring for airport transfers\n• Event coordination assistance\n• Customizable itineraries\n\nWe ensure every aspect of your transportation needs is handled professionally."
        },
        {
          title: "Safety & Security",
          content: "Your safety is our priority:\n\n• Regular vehicle maintenance\n• Professional driver training\n• Advanced safety systems\n• GPS tracking\n• 24/7 emergency support\n• Comprehensive insurance coverage\n\nTravel with complete peace of mind in our MKT Limo."
        },
        {
          title: "Booking & Rates",
          content: "Flexible booking options available:\n\n• Hourly and daily rates\n• Corporate packages\n• Event packages\n• Airport transfer rates\n• Multi-vehicle discounts\n• Long-term contracts\n\nWe offer competitive rates for premium service."
        },
        {
          title: "Frequently Asked Questions",
          content: "Common questions about our MKT Limo service:\n\n• Maximum Capacity: 8 passengers\n• Service Area: Metropolitan area and beyond\n• Advance Booking: Recommended 24-48 hours\n• Payment Options: All major credit cards accepted\n• Cancellation Policy: 24-hour notice required\n• Special Requests: Accommodated with advance notice"
        }
      ],
      conclusion: "The MKT Limo stands as a testament to Lincoln's commitment to luxury transportation. It combines the best elements of comfort, style, and functionality to create an unparalleled group travel experience. Whether for business or pleasure, the MKT Limo delivers a level of service and sophistication that exceeds expectations, making every journey memorable and every arrival grand."
    },
    specifications: [
      "Extended Wheelbase Design",
      "Premium Leather Interior",
      "Advanced Entertainment System",
      "Custom Ambient Lighting",
      "Privacy Partition",
      "Climate Control System",
      "Premium Sound System",
      "Multiple LCD Screens",
      "USB Charging Ports",
      "Wi-Fi Connectivity",
      "Air-Ride Suspension",
      "Professional Chauffeur Service",
      "24/7 Dispatch Support",
      "GPS Navigation",
      "Comprehensive Safety Features"
    ]
  }
};

export default function BlogDetail() {
  const params = useParams();
  const slug = params?.slug;
  const [blogPost, setBlogPost] = useState<BlogPostDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app, you would fetch the blog post data from an API
    // For now, we'll use our static data
    if (slug && blogPostsDetails[slug]) {
      setBlogPost(blogPostsDetails[slug]);
    }
    setLoading(false);
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-yellow-500"></div>
      </div>
    );
  }

  if (!blogPost) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Blog Post Not Found</h1>
          <p className="text-gray-600 mb-8">The blog post you're looking for doesn't exist or has been removed.</p>
          <a
            href="/blog"
            className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-bold py-2 px-6 rounded-full hover:from-yellow-500 hover:to-yellow-700 transition-all duration-300"
          >
            Back to Blog
          </a>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section with Image - Bigger and more luxurious */}
      <section className="relative h-[80vh] md:h-[90vh] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={blogPost.image}
            alt={blogPost.title}
            className="w-full h-full object-cover object-center scale-105 transition-transform duration-10000 hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"></div>
        </div>
        <div className="relative h-full flex items-end">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-20 md:pb-32">
            <div className="max-w-4xl">
              <span className="inline-block bg-gradient-to-r from-yellow-400 to-amber-600 text-black px-6 py-2 rounded-full text-sm font-bold mb-6 shadow-lg transform hover:scale-105 transition-all">
                {blogPost.category}
              </span>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 drop-shadow-lg">
                {blogPost.title}
              </h1>
              <p className="text-2xl text-white/90 mb-8 font-light drop-shadow-md">
                {blogPost.subtitle}
              </p>
              <div className="flex items-center text-white/80 text-base">
                <span className="flex items-center mr-8">
                  <i className="far fa-calendar mr-2"></i>
                  {blogPost.date}
                </span>
                <span className="flex items-center">
                  <i className="far fa-clock mr-2"></i>
                  {blogPost.readTime}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Content - Luxurious Styling */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <article className="prose prose-lg max-w-none">
                {/* Introduction */}
                <p className="text-2xl leading-relaxed text-gray-800 font-light border-l-4 border-yellow-500 pl-6 italic">
                  {blogPost.content.introduction}
                </p>

                {/* Content Sections */}
                {blogPost.content.sections.map((section, index) => (
                  <div key={index} className="mt-16">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8 relative">
                      <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-600 to-amber-700">{section.title}</span>
                      <span className="absolute bottom-0 left-0 w-24 h-1 bg-gradient-to-r from-yellow-400 to-amber-600"></span>
                    </h2>
                    <div className="text-gray-700 leading-relaxed whitespace-pre-line text-lg">
                      {section.content}
                    </div>
                  </div>
                ))}

                {/* Conclusion */}
                <div className="mt-16 p-8 bg-gradient-to-br from-gray-100 to-gray-50 rounded-xl border border-gray-200 shadow-sm">
                  <h2 className="text-2xl font-bold mb-6 relative inline-block">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-600 to-amber-700">Conclusion</span>
                    <span className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-400 to-amber-600"></span>
                  </h2>
                  <p className="text-gray-700 text-lg">
                    {blogPost.content.conclusion}
                  </p>
                </div>
              </article>

              {/* FAQ Section */}
              <div className="mt-16">
                <h2 className="text-3xl font-bold text-gray-900 mb-8">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-6">
                  <div className="p-6 bg-gray-50 rounded-xl border border-gray-100">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      Is the Lincoln Continental still in production?
                    </h3>
                    <p className="text-gray-700">
                      The Continental was recently retired in some markets, but Executive Travel models remain available through select dealers and luxury fleets.
                    </p>
                  </div>
                  <div className="p-6 bg-gray-50 rounded-xl border border-gray-100">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      Who is the Lincoln Continental best suited for?
                    </h3>
                    <p className="text-gray-700">
                      It is ideal for business executives, corporate services, luxury hotel transfers, and individuals who value comfort and prestige.
                    </p>
                  </div>
                  <div className="p-6 bg-gray-50 rounded-xl border border-gray-100">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      How does it compare to German luxury sedans?
                    </h3>
                    <p className="text-gray-700">
                      While German sedans are sportier, the Continental emphasizes comfort, elegance, and a more relaxed luxury experience.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                {/* Book This Vehicle */}
                <div className="p-8 bg-gradient-to-br from-gray-900 to-black rounded-xl border border-gray-800 shadow-lg mb-8">
                  <h3 className="text-2xl font-bold text-white mb-4">
                    <span className="text-yellow-400">Book</span> This Vehicle
                  </h3>
                  <p className="text-gray-300 mb-8">
                    Experience the luxury of the Lincoln Continental Sedan for your next executive travel needs.
                  </p>
                  <a
                    href="/booking-form"
                    className="block w-full bg-gradient-to-r from-yellow-500 to-amber-600 text-white py-4 px-6 rounded-lg font-bold text-center hover:from-yellow-600 hover:to-amber-700 transition-all duration-300 shadow-md transform hover:scale-105"
                  >
                    Book Now
                  </a>
                </div>

                {/* Related Vehicles */}
                <div className="p-8 bg-gradient-to-br from-gray-100 to-white rounded-xl border border-gray-200 shadow-lg mb-8">
                  <h3 className="text-2xl font-bold mb-6 relative inline-block">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-600 to-amber-700">Related Vehicles</span>
                    <span className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-400 to-amber-600"></span>
                  </h3>
                  <div className="space-y-4">
                    <a href="#" className="flex items-center gap-4 group">
                      <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 shadow-md">
                        <img
                          src="/icons/mkt-sedan.jpg"
                          alt="Lincoln MKT Sedan"
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 group-hover:text-yellow-600 transition-colors duration-300">
                          Lincoln MKT Sedan
                        </h4>
                        <p className="text-sm text-gray-600">
                          Business Class Excellence
                        </p>
                      </div>
                    </a>
                    <a href="#" className="flex items-center gap-4 group">
                      <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 shadow-md">
                        <img
                          src="/icons/mercedz-sedan.jpg"
                          alt="Mercedes Benz S-550"
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 group-hover:text-yellow-600 transition-colors duration-300">
                          Mercedes Benz S-550
                        </h4>
                        <p className="text-sm text-gray-600">
                          Ultimate Luxury
                        </p>
                      </div>
                    </a>
                    <a href="#" className="flex items-center gap-4 group">
                      <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 shadow-md">
                        <img
                          src="/icons/suv.jpg"
                          alt="Escalade SUV"
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 group-hover:text-yellow-600 transition-colors duration-300">
                          Escalade SUV
                        </h4>
                        <p className="text-sm text-gray-600">
                          Premium Group Travel
                        </p>
                      </div>
                    </a>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="p-8 bg-gradient-to-br from-gray-100 to-white rounded-xl border border-gray-200 shadow-lg">
                  <h3 className="text-2xl font-bold mb-6 relative inline-block">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-600 to-amber-700">Need More Information?</span>
                    <span className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-400 to-amber-600"></span>
                  </h3>
                  <p className="text-gray-700 mb-6">
                    Our luxury transportation specialists are ready to assist you with any questions.
                  </p>
                  <div className="space-y-4">
                    <a href="tel:+1234567890" className="flex items-center gap-3 text-gray-700 hover:text-yellow-600 transition-colors duration-300 p-3 rounded-lg hover:bg-gray-50">
                      <i className="fas fa-phone-alt text-yellow-500 text-xl"></i>
                      <span className="text-lg">(123) 456-7890</span>
                    </a>
                    <a href="mailto:info@luxuryfleet.com" className="flex items-center gap-3 text-gray-700 hover:text-yellow-600 transition-colors duration-300 p-3 rounded-lg hover:bg-gray-50">
                      <i className="fas fa-envelope text-yellow-500 text-xl"></i>
                      <span className="text-lg">info@luxuryfleet.com</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}