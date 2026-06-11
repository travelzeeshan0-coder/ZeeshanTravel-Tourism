export default function OfficeMap() {
  return (
    <section className="w-full bg-white pt-12">
      <div className="container mx-auto px-6 mb-8">
        <h2 className="text-3xl font-playfair font-bold text-slate-900 border-l-4 border-amber-500 pl-4 uppercase tracking-wider">Find Our Office</h2>
        <p className="text-slate-500 text-sm mt-1">
          Visit us for expert visa and travel consultancy services in Khulna.{" "}
          <a 
            href="https://maps.app.goo.gl/cfyPDM839gWLXRCC6" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-600 font-bold hover:underline ml-1">Get Directions on Google Maps</a>
        </p>
      </div>
      <div className="w-full h-[450px] overflow-hidden border-y border-slate-100">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3677.5677055018654!2d89.55086037531773!3d22.818476679318183!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ff91003ccfecfd%3A0x1d95235fdb5987d9!2sZeeshan%20Travel%20%26%20Tourism!5e0!3m2!1sen!2sbd!4v1715855000000!5m2!1sen!2sbd"
          width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
          className="grayscale hover:grayscale-0 transition-all duration-700"
        ></iframe>
      </div>
    </section>
  );
}