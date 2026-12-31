// Edit here. Prices and appointment slots are illustrative only.
// Keep service IDs stable. Image paths are relative to index.html.
const site = {
  brand: "Auto Glass Studio", logo: "", // optional path to Your Logo
  phone: "Booking demo", email: "Email enquiries are disabled",
  area: "At home or at work", address: "Illustrative service area",
  social: "Portfolio concept", socialURL: "", hours: "Example appointment slots",
  colors: { accent:"#ff363b", background:"#08090b", panel:"#111317", ink:"#ffffff", muted:"#b3b8c0" },
  currency:"USD", times:["9:00 AM","11:30 AM","2:00 PM","4:30 PM"],
  services:[
    {id:"front",title:"Windshield Replacement",price:350,image:"assets/0.webp",description:"A new windshield matched to your vehicle’s trim, sensors and glass features. The installer removes the old glass, prepares the frame and fits the new seal."},
    {id:"repair",title:"Chip & Crack Repair",price:85,image:"assets/1.webp",description:"For small chips and short cracks, a technician checks the depth and location of the damage before filling it with clear resin."},
    {id:"side",title:"Side Window Replacement",price:220,image:"assets/2.webp",description:"Broken glass is cleared from inside the door before a new pane goes in. The final check covers window travel, alignment and seals."},
    {id:"rear",title:"Rear Glass Replacement",price:320,image:"assets/3.webp",description:"A replacement rear window matched to the shape of your car and its built-in features, including defroster lines and antennas."},
    {id:"adas",title:"ADAS Calibration",price:195,image:"assets/4.webp",description:"A technician checks the vehicle’s camera requirements and follows the manufacturer’s calibration procedure for driver assistance systems."},
    {id:"mobile",title:"Mobile Glass Service",price:40,image:"assets/5.webp",description:"Choose a visit at home or work for eligible glass services. Select mobile service in the estimate to see the example travel fee."}
  ],
  vehicles:{
    Audi:["A4","A6","Q5"],BMW:["3 Series","5 Series","X3","X5"],Chevrolet:["Equinox","Silverado","Tahoe"],Ford:["Escape","F-150","Mustang"],Honda:["Accord","Civic","CR-V"],Hyundai:["Elantra","Tucson"],Jeep:["Grand Cherokee","Wrangler"],Kia:["Sportage","Sorento"],Lexus:["ES","RX"],Mazda:["3","CX-5"],"Mercedes-Benz":["C-Class","E-Class","GLE"],Nissan:["Altima","Rogue"],Porsche:["911","Cayenne","Macan"],Subaru:["Forester","Outback"],Tesla:["Model 3","Model S","Model X","Model Y"],Toyota:["Camry","Corolla","RAV4","Tacoma"],Volkswagen:["Golf","Jetta","Tiguan"],Volvo:["XC60","XC90"],Other:["Sedan","SUV","Truck","Van","Coupe"]
  }
}
