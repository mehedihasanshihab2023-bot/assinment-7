import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "প্রাইভেসি পলিসি | বাজার দর",
  description:
    "বাজার দর অ্যাপ কোন তথ্য সংগ্রহ করে, কীভাবে ব্যবহার করে এবং ব্যবহারকারীর গোপনীয়তা কীভাবে সুরক্ষিত রাখা হয়।",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold">প্রাইভেসি পলিসি</h1>
      <p className="mt-2 text-sm text-base-content/60">
        সর্বশেষ আপডেট: ২ ডিসেম্বর ২০২৬
      </p>

      <div className="mt-6 space-y-6 text-base leading-7 text-base-content/80">
        <section>
          <h2 className="text-xl font-semibold text-base-content">
            আমরা কী তথ্য সংগ্রহ করি
          </h2>
          <ul className="mt-2 list-disc space-y-1 pl-6">
            <li>নাম, ইমেইল ঠিকানা ও প্রোফাইল ছবি — Google বা GitHub দিয়ে লগইন করলে।</li>
            <li>ইমেইল ও পাসওয়ার্ড দিয়ে সাইন আপ করলে শুধু নাম ও ইমেইল।</li>
            <li>লগইন সেশন চালু রাখার জন্য প্রয়োজনীয় কুকি।</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-base-content">
            তথ্য কীভাবে ব্যবহার করা হয়
          </h2>
          <ul className="mt-2 list-disc space-y-1 pl-6">
            <li>আপনার অ্যাকাউন্ট তৈরি ও পরিচালনা করতে।</li>
            <li>লগইন অবস্থায় সুরক্ষিত পেজ (যেমন পণ্যের বিস্তারিত দাম) দেখাতে।</li>
            <li>প্রোফাইলের নাম হালনাগাদ করার মতো ব্যক্তিগতকরণ সেবা দিতে।</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-base-content">
            তথ্যের নিরাপত্তা ও সংরক্ষণ
          </h2>
          <p className="mt-2">
            ব্যবহারকারীর তথ্য একটি সুরক্ষিত MongoDB ডেটাবেসে সংরক্ষিত হয়। পাসওয়ার্ড
            এনক্রিপ্টেড (হ্যাশড) অবস্থায় থাকে এবং কখনোই সরাসরি পড়া যায় না। আমরা
            কোনো বিজ্ঞাপনদাতার কাছে তথ্য বিক্রি বা শেয়ার করি না।
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-base-content">
            আপনার অধিকার
          </h2>
          <p className="mt-2">
            আপনি যেকোনো সময় প্রোফাইল থেকে আপনার নাম পরিবর্তন করতে পারেন এবং
            অ্যাকাউন্ট মুছে ফেলার অনুরোধ করতে পারেন।
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-base-content">যোগাযোগ</h2>
          <p className="mt-2">
            গোপনীয়তা সংক্রান্ত কোনো প্রশ্ন থাকলে ইমেইল করুন:{" "}
            <a
              className="link link-primary"
              href="mailto:mehedihasanshihab2023@gmail.com"
            >
              mehedihasanshihab2023@gmail.com
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}
