export const doctor = {
  name: "Dr. Kishore Kumar Behera",
  designation: "Assistant Professor, Urology",
  specialization: "Consultant Urologist & Andrologist",
  qualifications: "MBBS, MS (General Surgery), MCh (Urology)",

  hospital: "Kalinga Institute of Medical Sciences (KIMS)",

  address: "Campus 5, KIIT Road, Patia, Bhubaneswar, Odisha - 751024",

  phone: "+91 94377 16070",
  phoneLink: "tel:+919437716070",
  whatsappNumber: "919437716070",

  opdDays: "Monday to Saturday",
  opdTime: "Contact the hospital to confirm timings",

  image: "/images/dr-kishore-kumar-behera.webp",

  maps: "https://www.google.com/maps/dir//Dr+Kishore+Kumar+Behera,+Kalinga+Inst+of+Industrial+Technology,+Campus+5,+KIMS+Hospital,+Street,+KIIT+Rd,+near+KIMS+HOSPITAL,+Chandaka+Industrial+Estate,+Patia,+Bhubaneswar,+Odisha+751024/@20.2784,85.9357,3890m/data=!3m1!1e3!4m8!4m7!1m0!1m5!1m1!1s0x3a1909003c27f9ef:0x3b1834d83453aebc!2m2!1d85.8139618!2d20.3527737?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D",

  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4232.674853941616!2d85.8139618!3d20.352773700000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1909003c27f9ef%3A0x3b1834d83453aebc!2sDr%20Kishore%20Kumar%20Behera!5e1!3m2!1sen!2sin!4v1797401995113!5m2!1sen!2sin",

  description:
    "Dr. Kishore Kumar Behera is an Assistant Professor of Urology and Consultant Urologist & Andrologist at KIMS Bhubaneswar.",

  services: [
    "Urinary Stone Management",
    "Bladder Stone Management",
    "Prostate Conditions (BPH)",
    "Urinary Tract Infections",
    "Urinary Tract Obstruction",
    "Ureteroscopy",
    "Laser Stone Management",
    "Minimally Invasive Urology",
    "Reconstructive Urology",
  ],
};

export const whatsappMessage = `Hello Doctor,

I would like to book an appointment with Dr. Kishore Kumar Behera at KIMS Bhubaneswar.

Please let me know the available appointment date and time.

Thank you.`;

export const whatsappUrl =
  `https://wa.me/${doctor.whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;