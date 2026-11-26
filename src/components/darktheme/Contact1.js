import React, { useState } from "react";
import contact_img from "../darktheme/images/contact_img.webp";
import Select from "react-select";
import { supabase } from "../superbase/SuperClient";
import { useNavigate } from "react-router-dom";
const Contact1 = () => {
  const [selectedService, setSelectedService] = useState(null);
    const [selectedCountry, setSelectedCountry] = useState(null);


  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    service: "",
    country:"",
    description: "",
  });
  const [phoneError, setPhoneError] = useState("");

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const { name, email, mobile, service,country,description } = formData;
    // 🔥 Phone validation
    const phoneRegex = /^[6-9]\d{9}$/;

    if (!phoneRegex.test(mobile)) {
      setPhoneError(
        "Please enter a valid 10-digit mobile number starting with 6–9.",
      );
      setLoading(false);
      return;
    } else {
      setPhoneError("");
    }

    try {
      const { error } = await supabase
        .from("NestoricForm")
        .insert([{ name, email, mobile, service,country ,description }]);

      if (error) throw error;

      setFormData({
        name: "",
        email: "",
        mobile: "",
        service: "",
        country:"",
        description: "",
      });

      setSelectedService(null); // 🔥 clears react-select
      navigate("/thank-you");
    } catch (err) {
      console.error("Supabase error:", err.message);
      alert("Failed to submit form. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const customStyles = {
    control: (base) => ({
      ...base,
      backgroundColor: "transparent",
      border: "none",
      borderBottom: "1px solid rgba(255,255,255,0.6)",
      borderRadius: 0,
      boxShadow: "none",
      minHeight: "40px",
      fontSize: "inherit", // ✅ inherit from className
    }),

    valueContainer: (base) => ({
      ...base,
      paddingLeft: 0,
      paddingRight: 0,
      fontSize: "inherit",
    }),

    input: (base) => ({
      ...base,
      margin: 0,
      padding: 0,
      fontSize: "inherit",
      color: "#fff",
    }),

    placeholder: (base) => ({
      ...base,
      marginLeft: 0,
      fontSize: "inherit",
      color: "rgba(255,255,255,0.6)",
    }),

    singleValue: (base) => ({
      ...base,
      marginLeft: 0,
      fontSize: "inherit",
      color: "#fff",
    }),

    menu: (base) => ({
      ...base,
      backgroundColor: "#E2E8F0",
      fontSize: "14px", // mobile default
    }),

    option: (base, state) => ({
      ...base,
      fontSize: "14px",
      backgroundColor: state.isSelected
        ? "#CBD5E1"
        : state.isFocused
          ? "#F1F5F9"
          : "transparent",
      color: "#000",
      cursor: "pointer",
    }),
  };

  // ✅ Disable button if any field is empty
  const isDisabled =
    !formData.name ||
    !formData.email ||
    !formData.mobile ||
    !formData.service ||
    !formData.country ||
    !formData.description ||
    phoneError;

  const serviceOptions = [
    { value: "digital marketing", label: "Digital Marketing" },
    { value: "seo optimisation", label: "SEO Optimisation" },
    { value: "content writing", label: "Content Writing" },
    {
      value: "website design & development",
      label: "Website Design & Development",
    },
    {
      value: "APP development",
      label: "APP Development",
    },
    {
      value: "online reputation management",
      label: "Online Reputation Management",
    },
    { value: "performance marketing", label: "Performance Marketing" },
  ];

  const countryOptions = [
  { value: "afghanistan", label: "Afghanistan" },
  { value: "albania", label: "Albania" },
  { value: "algeria", label: "Algeria" },
  { value: "andorra", label: "Andorra" },
  { value: "angola", label: "Angola" },
  { value: "antigua and barbuda", label: "Antigua and Barbuda" },
  { value: "argentina", label: "Argentina" },
  { value: "armenia", label: "Armenia" },
  { value: "australia", label: "Australia" },
  { value: "austria", label: "Austria" },
  { value: "azerbaijan", label: "Azerbaijan" },
  { value: "bahamas", label: "Bahamas" },
  { value: "bahrain", label: "Bahrain" },
  { value: "bangladesh", label: "Bangladesh" },
  { value: "barbados", label: "Barbados" },
  { value: "belarus", label: "Belarus" },
  { value: "belgium", label: "Belgium" },
  { value: "belize", label: "Belize" },
  { value: "benin", label: "Benin" },
  { value: "bhutan", label: "Bhutan" },
  { value: "bolivia", label: "Bolivia" },
  { value: "bosnia and herzegovina", label: "Bosnia and Herzegovina" },
  { value: "botswana", label: "Botswana" },
  { value: "brazil", label: "Brazil" },
  { value: "brunei", label: "Brunei" },
  { value: "bulgaria", label: "Bulgaria" },
  { value: "burkina faso", label: "Burkina Faso" },
  { value: "burundi", label: "Burundi" },
  { value: "cambodia", label: "Cambodia" },
  { value: "cameroon", label: "Cameroon" },
  { value: "canada", label: "Canada" },
  { value: "cape verde", label: "Cape Verde" },
  { value: "central african republic", label: "Central African Republic" },
  { value: "chad", label: "Chad" },
  { value: "chile", label: "Chile" },
  { value: "china", label: "China" },
  { value: "colombia", label: "Colombia" },
  { value: "comoros", label: "Comoros" },
  { value: "congo", label: "Congo" },
  { value: "costa rica", label: "Costa Rica" },
  { value: "croatia", label: "Croatia" },
  { value: "cuba", label: "Cuba" },
  { value: "cyprus", label: "Cyprus" },
  { value: "czechia", label: "Czechia" },
  { value: "denmark", label: "Denmark" },
  { value: "djibouti", label: "Djibouti" },
  { value: "dominica", label: "Dominica" },
  { value: "dominican republic", label: "Dominican Republic" },
  { value: "ecuador", label: "Ecuador" },
  { value: "egypt", label: "Egypt" },
  { value: "el salvador", label: "El Salvador" },
  { value: "equatorial guinea", label: "Equatorial Guinea" },
  { value: "eritrea", label: "Eritrea" },
  { value: "estonia", label: "Estonia" },
  { value: "eswatini", label: "Eswatini" },
  { value: "ethiopia", label: "Ethiopia" },
  { value: "fiji", label: "Fiji" },
  { value: "finland", label: "Finland" },
  { value: "france", label: "France" },
  { value: "gabon", label: "Gabon" },
  { value: "gambia", label: "Gambia" },
  { value: "georgia", label: "Georgia" },
  { value: "germany", label: "Germany" },
  { value: "ghana", label: "Ghana" },
  { value: "greece", label: "Greece" },
  { value: "grenada", label: "Grenada" },
  { value: "guatemala", label: "Guatemala" },
  { value: "guinea", label: "Guinea" },
  { value: "guinea-bissau", label: "Guinea-Bissau" },
  { value: "guyana", label: "Guyana" },
  { value: "haiti", label: "Haiti" },
  { value: "honduras", label: "Honduras" },
  { value: "hungary", label: "Hungary" },
  { value: "iceland", label: "Iceland" },
  { value: "india", label: "India" },
  { value: "indonesia", label: "Indonesia" },
  { value: "iran", label: "Iran" },
  { value: "iraq", label: "Iraq" },
  { value: "ireland", label: "Ireland" },
  { value: "israel", label: "Israel" },
  { value: "italy", label: "Italy" },
  { value: "jamaica", label: "Jamaica" },
  { value: "japan", label: "Japan" },
  { value: "jordan", label: "Jordan" },
  { value: "kazakhstan", label: "Kazakhstan" },
  { value: "kenya", label: "Kenya" },
  { value: "kiribati", label: "Kiribati" },
  { value: "kuwait", label: "Kuwait" },
  { value: "kyrgyzstan", label: "Kyrgyzstan" },
  { value: "laos", label: "Laos" },
  { value: "latvia", label: "Latvia" },
  { value: "lebanon", label: "Lebanon" },
  { value: "lesotho", label: "Lesotho" },
  { value: "liberia", label: "Liberia" },
  { value: "libya", label: "Libya" },
  { value: "liechtenstein", label: "Liechtenstein" },
  { value: "lithuania", label: "Lithuania" },
  { value: "luxembourg", label: "Luxembourg" },
  { value: "madagascar", label: "Madagascar" },
  { value: "malawi", label: "Malawi" },
  { value: "malaysia", label: "Malaysia" },
  { value: "maldives", label: "Maldives" },
  { value: "mali", label: "Mali" },
  { value: "malta", label: "Malta" },
  { value: "marshall islands", label: "Marshall Islands" },
  { value: "mauritania", label: "Mauritania" },
  { value: "mauritius", label: "Mauritius" },
  { value: "mexico", label: "Mexico" },
  { value: "micronesia", label: "Micronesia" },
  { value: "moldova", label: "Moldova" },
  { value: "monaco", label: "Monaco" },
  { value: "mongolia", label: "Mongolia" },
  { value: "montenegro", label: "Montenegro" },
  { value: "morocco", label: "Morocco" },
  { value: "mozambique", label: "Mozambique" },
  { value: "myanmar", label: "Myanmar" },
  { value: "namibia", label: "Namibia" },
  { value: "nauru", label: "Nauru" },
  { value: "nepal", label: "Nepal" },
  { value: "netherlands", label: "Netherlands" },
  { value: "new zealand", label: "New Zealand" },
  { value: "nicaragua", label: "Nicaragua" },
  { value: "niger", label: "Niger" },
  { value: "nigeria", label: "Nigeria" },
  { value: "north korea", label: "North Korea" },
  { value: "north macedonia", label: "North Macedonia" },
  { value: "norway", label: "Norway" },
  { value: "oman", label: "Oman" },
  { value: "pakistan", label: "Pakistan" },
  { value: "palau", label: "Palau" },
  { value: "palestine", label: "Palestine" },
  { value: "panama", label: "Panama" },
  { value: "papua new guinea", label: "Papua New Guinea" },
  { value: "paraguay", label: "Paraguay" },
  { value: "peru", label: "Peru" },
  { value: "philippines", label: "Philippines" },
  { value: "poland", label: "Poland" },
  { value: "portugal", label: "Portugal" },
  { value: "qatar", label: "Qatar" },
  { value: "romania", label: "Romania" },
  { value: "russia", label: "Russia" },
  { value: "rwanda", label: "Rwanda" },
  { value: "saint kitts and nevis", label: "Saint Kitts and Nevis" },
  { value: "saint lucia", label: "Saint Lucia" },
  { value: "saint vincent and the grenadines", label: "Saint Vincent and the Grenadines" },
  { value: "samoa", label: "Samoa" },
  { value: "san marino", label: "San Marino" },
  { value: "sao tome and principe", label: "Sao Tome and Principe" },
  { value: "saudi arabia", label: "Saudi Arabia" },
  { value: "senegal", label: "Senegal" },
  { value: "serbia", label: "Serbia" },
  { value: "seychelles", label: "Seychelles" },
  { value: "sierra leone", label: "Sierra Leone" },
  { value: "singapore", label: "Singapore" },
  { value: "slovakia", label: "Slovakia" },
  { value: "slovenia", label: "Slovenia" },
  { value: "solomon islands", label: "Solomon Islands" },
  { value: "somalia", label: "Somalia" },
  { value: "south africa", label: "South Africa" },
  { value: "south korea", label: "South Korea" },
  { value: "south sudan", label: "South Sudan" },
  { value: "spain", label: "Spain" },
  { value: "sri lanka", label: "Sri Lanka" },
  { value: "sudan", label: "Sudan" },
  { value: "suriname", label: "Suriname" },
  { value: "sweden", label: "Sweden" },
  { value: "switzerland", label: "Switzerland" },
  { value: "syria", label: "Syria" },
  { value: "taiwan", label: "Taiwan" },
  { value: "tajikistan", label: "Tajikistan" },
  { value: "tanzania", label: "Tanzania" },
  { value: "thailand", label: "Thailand" },
  { value: "timor-leste", label: "Timor-Leste" },
  { value: "togo", label: "Togo" },
  { value: "tonga", label: "Tonga" },
  { value: "trinidad and tobago", label: "Trinidad and Tobago" },
  { value: "tunisia", label: "Tunisia" },
  { value: "turkiye", label: "Türkiye" },
  { value: "turkmenistan", label: "Turkmenistan" },
  { value: "tuvalu", label: "Tuvalu" },
  { value: "uganda", label: "Uganda" },
  { value: "ukraine", label: "Ukraine" },
  { value: "united arab emirates", label: "United Arab Emirates" },
  { value: "united kingdom", label: "United Kingdom" },
  { value: "united states", label: "United States" },
  { value: "uruguay", label: "Uruguay" },
  { value: "uzbekistan", label: "Uzbekistan" },
  { value: "vanuatu", label: "Vanuatu" },
  { value: "vatican city", label: "Vatican City" },
  { value: "venezuela", label: "Venezuela" },
  { value: "vietnam", label: "Vietnam" },
  { value: "yemen", label: "Yemen" },
  { value: "zambia", label: "Zambia" },
  { value: "zimbabwe", label: "Zimbabwe" }
];

  return (
    <section
      id="contact"
      className="glow-text relative bg-black  py-24 px-4 md:px-16 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,#4c1d95_0%,#000_60%)] opacity-60"></div>

      <div className="relative z-10 max-w-7xl lg:px-10 mx-auto grid lg:grid-cols-2 gap-20">
        {/* LEFT SIDE */}
        <div>
          <h2
            className="text-2xl  md:text-3xl lg:text-5xl font-light leading-tight max-w-xl
          "
            style={{
              textShadow: `
      0 0 8px rgba(255,255,255,0.25),
      0 0 18px rgba(255,255,255,0.15)
    `,
            }}
          >
            “Ready to build your brand or website? Fill out the form and let’s
            create something great together.”
          </h2>
        </div>

        {/* RIGHT SIDE */}
        <div className="space-y-10 ">
          {/* Info Label */}
          <p className="text-xs tracking-widest  uppercase">Info</p>

          {/* FORM */}
          <form className="space-y-8" onSubmit={handleSubmit}>
            {/* 2 Column Inputs */}
            <div className="grid sm:grid-cols-2 gap-8">
              <div>
                <label className="text-xs">NAME</label>
                <input
                  type="text"
                  name="name"
                  maxLength={35}
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full bg-transparent py-2 text-[14px] md:text-[16px] border-b border-white focus:border-indigo-500  placeholder-white/90 focus:outline-none"
                  required
                />
                {/* <input
                  type="text"
                  placeholder="First Last"
                  className="w-full bg-transparent border-b border-white/20 py-2 focus:outline-none focus:border-white"
                /> */}
              </div>

              <div>
                <label className="text-xs uppercase">PHONE/Whatsapp</label>
                <input
                  type="tel"
                  name="mobile"
                  value={formData.mobile}
                  // onChange={handleChange}
                  maxLength={10}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, "");
                    setFormData((prev) => ({ ...prev, mobile: value }));

                    // live validation (optional)
                    if (value.length === 10 && !/^[6-9]\d{9}$/.test(value)) {
                      setPhoneError("Invalid phone number.");
                    } else {
                      setPhoneError("");
                    }
                  }}
                  className={`w-full bg-transparent border-b placeholder-white outline-none py-2 text-sm 
      ${
        phoneError
          ? "border-red-500"
          : "border-white/90 focus:border-indigo-500"
      }`}
                  disabled={loading}
                  placeholder="Enter your Mobile/WhatsApp Number"
                  // className="w-full bg-transparent text-[14px] md:text-[16px] border-b border-white/60 focus:border-indigo-500 text-white placeholder-white/70  focus:outline-none"
                  required
                />
                {phoneError && (
                  <p className="text-red-500 text-xs mt-1">{phoneError}</p>
                )}
              </div>

              <div>
                <label className="text-xs">SERVICES</label>
                <Select
                  options={serviceOptions}
                  placeholder="Select your service"
                  styles={customStyles}
                  components={{ IndicatorSeparator: null }}
                  className="text-[14px] md:text-[16px]"
                  classNamePrefix="react-select"
                  value={selectedService} // ✅ controlled value
                  onChange={(selected) => {
                    setSelectedService(selected); // for react-select
                    setFormData({ ...formData, service: selected.value }); // for form submit
                  }}
                />
              </div>
     <div>
  <label className="text-xs mb-1 block">COUNTRY</label>

  <Select
    options={countryOptions}
    placeholder="Select your country"
    styles={customStyles}
    components={{ IndicatorSeparator: null }}
    className="text-[14px] md:text-[16px]"
    classNamePrefix="react-select"
    value={selectedCountry}
    onChange={(selected) => {
      setSelectedCountry(selected);
      setFormData((prev) => ({
        ...prev,
        country: selected?.value || "",
      }));
    }}
    isSearchable
    isClearable
    noOptionsMessage={() => "No country found"}
  />
</div>

              <div>
                <label className="text-xs">EMAIL</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full bg-transparent py-2 text-[14px] md:text-[16px] border-b border-white focus:border-indigo-500  placeholder-white/90  focus:outline-none"
                  required
                />
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="text-xs ">MESSAGE</label>
              <textarea
                name="description"
                rows="4"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your project..."
                className="w-full bg-transparent py-2 border-b text-[14px] md:text-[16px] border-white focus:border-indigo-500  placeholder-white/90 focus:outline-none resize-none"
                required
              />
            </div>

            {/* Submit */}
            {/* <button className="px-6 py-2 rounded-full bg-white/10 hover:bg-white/20 transition">
              Submit
            </button> */}
            <button
              type="submit"
              disabled={isDisabled || loading}
              className={`py-2 px-6 rounded-[25px] bg-white/10 transition ${
                isDisabled || loading
                  ? "bg-slate-100 cursor-not-allowed "
                  : "bg-slate-200 hover:bg-slate-100 hover:text-black "
              }`}
            >
              {loading ? "Submitting..." : "Submit"}
            </button>
          </form>

          {/* Image */}
          <div className="rounded-2xl overflow-hidden">
            <img
              src={contact_img}
              alt="Team working"
              className="w-full h-[440px] object-cover"
            />
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <div>
              <p className="text-xs uppercase mb-2">General</p>
              <p className="text-lg">
                info@nestoricdigital.com / +91 63619 85560
              </p>
            </div>

            {/* <div>
              <p className="text-xs text-gray-400 uppercase mb-2">Socials</p>
              <div className="flex gap-6 text-lg">
                <span>X</span>
                <span>Fb</span>
                <span>In</span>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact1;
