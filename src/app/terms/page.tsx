import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ব্যবহারের শর্তাবলি | বাজার দর",
  description: "বাজার দর অ্যাপ ব্যবহারের শর্তাবলি ও দায়সীমা।",
};

export default function TermsPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold">ব্যবহারের শর্তাবলি</h1>
      <p className="mt-2 text-sm text-base-content/60">
        সর্বশেষ আপডেট: ২ ডিসেম্বর ২০২৬
      </p>

      <div className="mt-6 space-y-6 text-base leading-7 text-base-content/80">
        <section>
          <h2 className="text-xl font-semibold text-base-content">
            সেবার বিবরণ
          </h2>
          <p className="mt-2">
            বাজার দর একটি তথ্যভিত্তিক ওয়েব অ্যাপ, যা প্রতিদিনের নিত্যপণ্যের দাম
            (চাল, ডাল, তেল, সবজি, মাছ, মাংস, ডিম-দুধ, মসলা) এক জায়গায় দেখায়।
            সাইন ইন করা ব্যবহারকারীরা পণ্যের বিস্তারিত বাজারভিত্তিক দাম দেখতে পারেন।
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-base-content">
            অ্যাকাউন্টের দায়িত্ব
          </h2>
          <ul className="mt-2 list-disc space-y-1 pl-6">
            <li>আপনার লগইন তথ্য গোপন রাখা আপনার দায়িত্ব।</li>
            <li>অন্য কারো নামে বা ক্ষতিকর উদ্দেশ্যে অ্যাকাউন্ট ব্যবহার করা যাবে না।</li>
            <li>ভুল বা বানোয়াট তথ্য দিয়ে অ্যাকাউন্ট তৈরি করা যাবে না।</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-base-content">
            দামের তথ্য সম্পর্কে
          </h2>
          <p className="mt-2">
            দামের তথ্য বিভিন্ন বাজার ও উন্মুক্ত উৎস থেকে সংগ্রহ করা হয় এবং শুধু
            তথ্যগত উদ্দেশ্যে দেওয়া হয়। বাস্তব বাজারের দাম সময় ও স্থানভেদে ভিন্ন
            হতে পারে। কোনো আর্থিক বা বাণিজ্যিক সিদ্ধান্তের একমাত্র ভিত্তি হিসেবে এই
            তথ্য ব্যবহার করা উচিত নয়।
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-base-content">দায়সীমা</h2>
          <p className="mt-2">
            সেবাটি “যেমন আছে তেমন” ভিত্তিতে 제공 করা হয়। তথ্যের নির্ভুলতা বা
            নিরবচ্ছিন্ন সেবার কোনো নিশ্চয়তা দেওয়া হয় না।
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-base-content">
            শর্তাবলির পরিবর্তন
          </h2>
          <p className="mt-2">
            প্রয়োজন অনুযায়ী এই শর্তাবলি হালনাগাদ হতে পারে। গুরুত্বপূর্ণ পরিবর্তন
            হলে সাইটে জানানো হবে।
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-base-content">যোগাযোগ</h2>
          <p className="mt-2">
            শর্তাবলি সংক্রান্ত প্রশ্ন থাকলে ইমেইল করুন:{" "}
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
