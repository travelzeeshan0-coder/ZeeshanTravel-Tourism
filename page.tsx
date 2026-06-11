export default function LegalInfo() {
  return (
    <main className="py-32 bg-white">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="mb-16">
          <h1 className="font-playfair text-4xl font-bold mb-4 border-b pb-4 text-slate-900">Terms & Conditions</h1>
          <p className="text-slate-500 mb-8 italic">সর্বশেষ পরিমার্জন: মে ২০২৪ (Last Updated: May 2024)</p>
        </div>

        <div className="space-y-10 text-slate-700 leading-relaxed">
          {/* Terms & Conditions Sections */}
          <section>
            <h2 className="text-2xl font-bold mb-4 text-blue-900">১. সেবার ধরণ (Scope of Service)</h2>
            <p>জিশান ট্রাভেল এন্ড ট্যুরিজম একটি ভিসা কনসালটেন্সি প্রতিষ্ঠান। আমরা ক্লায়েন্টদের হয়ে ফাইল প্রস্তুত এবং এম্বাসি প্রসেসিং এ সহায়তা করি। আমরা কোনো এম্বাসি বা ভিসা প্রদানকারী কর্তৃপক্ষ নই।</p>
          </section>

          <section className="bg-amber-50 p-6 rounded-2xl border-l-4 border-amber-500">
            <h2 className="text-2xl font-bold mb-4 text-blue-900">২. ভিসা গ্যারান্টি পলিসি (No Visa Guarantee)</h2>
            <p className="italic font-medium">
              ভিসা পাওয়া বা না পাওয়া সম্পূর্ণভাবে সংশ্লিষ্ট দেশের এম্বাসি বা হাই কমিশনের ওপর নির্ভর করে। কোনো কনসালটেন্ট বা এজেন্ট শতভাগ ভিসা পাওয়ার নিশ্চয়তা দিতে পারে না। জিশান ট্রাভেল এন্ড ট্যুরিজম ভিসা রিজেকশনের জন্য দায়ী থাকবে না।
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-blue-900">৩. নথিপত্রের সত্যতা (Document Authenticity)</h2>
            <p>ক্লায়েন্ট কর্তৃক সরবরাহকৃত সকল নথিপত্র অবশ্যই বৈধ এবং সত্য হতে হবে। যদি কোনো জাল কাগজপত্র (Fake Documents) ধরা পড়ে, তবে তার সকল আইনি দায়ভার ক্লায়েন্টকে বহন করতে হবে।</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-blue-900">৪. পেমেন্ট এবং রিফান্ড পলিসি (Payment & Refund Policy)</h2>
            <ul className="list-disc ml-6 mt-2 space-y-2">
              <li>ভিসা প্রসেসিং ফি এবং এম্বাসি ফি সাধারণত অফেরতযোগ্য।</li>
              <li>ফাইল প্রসেসিং শুরু হওয়ার পর সার্ভিস চার্জ রিফান্ড করা হয় না।</li>
              <li>ভিসা রিজেক্ট হলে এম্বাসি ফি বা প্রসেসিং চার্জ ফেরতের কোনো সুযোগ নেই।</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-blue-900">৫. আইনী নিশ্চয়তা (Legal Agreement)</h2>
            <p>গ্রাহকের সর্বোচ্চ নিরাপত্তার স্বার্থে আমরা আমাদের প্রতিটি কাজের সম্পূর্ণ প্রসেস ৩০০ টাকার জুডিশিয়াল স্ট্যাম্পে ডিড (Deed) এর মাধ্যমে সম্পন্ন করে থাকি।</p>
          </section>

          <section className="bg-slate-900 text-white p-8 rounded-3xl">
            <h2 className="text-xl font-bold mb-4 text-amber-500">অঙ্গীকারনামা (Pledge)</h2>
            <p className="text-sm text-slate-300">আমাদের মাধ্যমে কোনো ফাইল সাবমিট করা মানে আপনি উপরের সকল শর্তাবলী পড়েছেন এবং মেনে নিয়েছেন বলে গণ্য হবে।</p>
          </section>

          {/* Privacy Policy Sections */}
          <div className="pt-20 border-t mt-20">
            <h1 className="font-playfair text-4xl font-bold mb-4 border-b pb-4 text-slate-900">Privacy Policy</h1>
            <p className="text-slate-500 mb-8 italic">Last Updated: মে ২০২৪ (May 2024)</p>

            <section className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-4 text-blue-900">১. তথ্য সংগ্রহ (Information Collection)</h2>
                <p>ভিসা প্রসেসিং এবং ট্রাভেল কনসালটেন্সি সেবার জন্য আমরা আপনার নাম, ফোন নম্বর, ইমেইল ঠিকানা, এবং পাসপোর্ট সম্পর্কিত তথ্য সংগ্রহ করি।</p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4 text-blue-900">২. তথ্যের ব্যবহার (Use of Information)</h2>
                <p>আপনার সংগৃহীত তথ্য নিম্নোক্ত কাজে ব্যবহৃত হয়:</p>
                <ul className="list-disc ml-6 mt-2 space-y-2">
                  <li>এম্বাসি বা কনসুলেটে ভিসা আবেদনের জন্য।</li>
                  <li>এয়ারলাইন্স বা হোটেল বুকিং নিশ্চিত করতে।</li>
                  <li>আপনার সাথে সরাসরি যোগাযোগ এবং প্রয়োজনীয় আপডেট প্রদান করতে।</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4 text-blue-900">৩. নথিপত্র সুরক্ষা (Document Protection)</h2>
                <p>আপনার পাসপোর্ট কপি এবং অন্যান্য ব্যক্তিগত নথিপত্র অত্যন্ত গোপনীয়তার সাথে হ্যান্ডেল করা হয়। আমরা কখনোই আপনার অনুমতি ছাড়া তৃতীয় পক্ষের কাছে তথ্য বিক্রি করি না।</p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4 text-blue-900">৪. তথ্য সংরক্ষণ ও মুছে ফেলা (Data Retention)</h2>
                <p>আপনার ফাইল প্রসেসিং সম্পন্ন হওয়ার ৬ মাস পর্যন্ত আমরা প্রয়োজনীয় রেকর্ড সংরক্ষণ করি। এরপর ক্লায়েন্ট চাইলে সকল ডিজিটাল কপি আমাদের সার্ভার থেকে ডিলিট করে দেওয়া হয়।</p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4 text-blue-900">৫. যোগাযোগ (Contact)</h2>
                <p>আমাদের প্রাইভেসী পলিসি নিয়ে কোনো প্রশ্ন থাকলে যোগাযোগ করুন: <strong>travelzeeshan0@gmail.com</strong></p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}