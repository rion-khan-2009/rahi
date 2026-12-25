# অরণ্যা: deploy করার নিয়ম

## শুরুতে
ডাউনলোড করা zip ফাইলে Right click > **Extract All** করুন। `aronna` ফোল্ডারের ভেতরে `index.html` দেখতে পাবেন।
এই সাইটে কোনো build লাগে না।

## পদ্ধতি ১: Netlify Drop (সবচেয়ে সহজ, ২ থেকে ৫ মিনিট)
1. ব্রাউজারে https://app.netlify.com/drop খুলে login করুন।
2. `aronna` ফোল্ডারটা টেনে পেজের বাক্সে ছেড়ে দিন।
3. কিছুক্ষণ পরে `https://....netlify.app` লিংক পাবেন। এটাই আপনার live URL।
4. নাম বদলাতে: Site configuration > Change site name।

## পদ্ধতি ২: GitHub + Netlify
1. github.com > উপরে ডানে **+** > **New repository**।
2. নাম দিন `aronna-gift`, **Private** বেছে নিন, **Create repository** চাপুন।
3. **uploading an existing file** লিংকে চাপুন। `aronna` ফোল্ডারের *ভেতরের* সব ফাইল ও ফোল্ডার টেনে দিন, তারপর **Commit changes**।
4. Netlify > **Add new project** > **Import an existing project** > **GitHub** > অনুমতি দিন > `aronna-gift` বেছে নিন।
5. Branch: `main`
6. Build command: **খালি রাখুন**
7. Publish directory: `.` (শুধু একটা ডট)
8. **Deploy** চাপুন। শেষ হলে উপরে live URL দেখাবে।

(Vite প্রজেক্টে সাধারণত `npm run build` আর `dist` লাগে, কিন্তু **এই সাইটে লাগবে না**।)

## ছবি বদলানো বা যোগ করা
ছবিগুলো `photos/` ফোল্ডারে আছে (1.jpg থেকে 10.jpg)। একই নামে নতুন ছবি দিলেই বদলে যাবে।
নতুন ছবি যোগ করলে `data.js` ফাইলের `[1,2,3,4,5,6,7,8,9]` তালিকায় 11 যোগ করুন।

## গান
`music/song.mp3` এই সাইটের জন্য বানানো একটা নরম সুর। অন্য গান চাইলে (অনুমতি আছে এমন) একই নামে বদলে দিন।

## পরে আপডেট করা
GitHub পদ্ধতি: repository তে ফাইল খুলে পেন্সিল আইকনে edit করুন বা **Add file > Upload files**, তারপর Commit। Netlify নিজে থেকেই আপডেট করবে।
Drop পদ্ধতি: প্রজেক্টের **Deploys** ট্যাবে পুরো ফোল্ডারটা আবার টেনে দিন।

## গোপনীয়তা
লিংক যার কাছে যাবে সে-ই ছবি ও চিঠি দেখতে পারবে। লিংক শুধু রাহিকে পাঠান। সে চাইলে সাইটটা মুছে দিন।
