// ছবি বদলাতে বা ক্রম পাল্টাতে শুধু এই তালিকা বদলান। caption চাইলে লিখুন।
const PHOTOS = [1,2,3,4,5,6,7,8,9,10].map(n => ({ src: `photos/${n}.jpg`, caption: "" }));
// কোন অধ্যায়ে কোন ছবি (ছবির নম্বর)
const PICK = { birthday: 5, intro: 2, forest: 4, finale: 3 };

const LETTER = `Happy Birthday, Rahi Muni! <3

Wishing you a very happy birthday! May your life be filled with happiness, success, peace, and endless beautiful moments. May all your dreams come true, and may you always have reasons to smile.

There are a few things I want to say today, perhaps things I couldn't express properly before.

Maybe I was waiting for you, hoping that someday things would be the way they used to be. But perhaps I couldn't make that wait meaningful enough. Maybe I didn't know how to express what I truly felt, or maybe it was simply my failure.

I always wanted to understand you better. I wanted to know your thoughts, your feelings, and the reasons behind your decisions. But perhaps I couldn't give enough time to that understanding. Maybe I was too busy explaining my own perspective that I failed to understand yours.

Sometimes I still ask myself, were all those things I said against your choices really about controlling you? Was there any intention of establishing authority over you simply because you were a girl? Or was I just trying, in my own imperfect way, to look out for your well-being? I don't know whether I was right or wrong, but one thing I know for sure is that I always wanted good things for you.

Perhaps life has taken you towards someone else now. You have someone new to share your happiness with, and I genuinely wish you both a beautiful journey ahead. But even if our paths are different now, I still wish the very best for you in every aspect of life.

There is one thing I will never forget, and that is your contribution to my journey. Honestly, I don't think I would have made it to Notre Dame College without the mental support you gave me. Your encouragement and presence helped me through some difficult times. This is not just a compliment; it is something I truly believe. Thank you for being a part of that achievement. I will always be grateful to you for that.

And yes, I gave you a name, অরণ্যা. Perhaps you don't realize how special that name became to me. It carries memories of a friendship that once meant so much.

You know, I still haven't found a friend quite like you. Maybe that's why I sometimes find myself waiting for just one simple message from someone. I don't know whether that feeling will ever change, but I guess some people leave a place in our lives that isn't easily filled by someone else.

I don't expect anything from you through these words. I just wanted to express a few things that perhaps remained unsaid.

As you begin a new chapter of your life with your new partner, I wish you both endless happiness, mutual respect, understanding, and success. May Allah bless your journey and keep you happy.

Happy Birthday once again, Rahi Muni. <3

No matter how much life changes, I will always be grateful that our paths crossed. Take care of yourself, keep smiling, and never stop chasing your dreams.

With lots of respect and the very best wishes.`.split("\n\n");
