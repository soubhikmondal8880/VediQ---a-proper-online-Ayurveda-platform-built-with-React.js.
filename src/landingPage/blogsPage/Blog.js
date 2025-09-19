import React, { useState } from "react";
import "./Blog.css";
import logo from "../home/logo.png";


const blogPosts = [
  {
    id: 1,
    title: "🌿 Benefits of Ayurveda in Daily Life",
    date: "September 18, 2025",
    author: "Dr. Anjali Sharma",
    excerpt:
      "Ayurveda is an ancient Indian system of medicine that emphasizes natural remedies, diet, and lifestyle to promote holistic health...",
    fullText:
      "Ayurveda is an ancient Indian system of medicine that emphasizes natural remedies, diet, and lifestyle to promote holistic health. It is based on the balance of the three doshas: Vata, Pitta, and Kapha. In daily life, Ayurveda can help improve digestion, reduce stress, boost immunity, and promote better sleep. Practices such as yoga, meditation, herbal remedies, and mindful eating play a vital role in achieving harmony of mind, body, and spirit.",
    image:
      "https://cdn-ilcijin.nitrocdn.com/VrATghJHvWwiuSavUfBjAkMshVqCrzGv/assets/images/optimized/rev-3d3200a/fazlaninaturesnest.com/wp-content/uploads/2024/07/How-Can-We-Integrate-Ayurveda-Into-Modern-Life-and-Embrace-It-in-Our-Daily-Lives.jpg",
  },
  {
    id: 2,
    title: "🍵 Herbal Remedies for Better Immunity",
    date: "September 10, 2025",
    author: "Dr. Rajesh Verma",
    excerpt:
      "Discover natural Ayurvedic herbs like Tulsi, Ashwagandha, and Giloy that can help strengthen your immune system naturally...",
    fullText:
      "Herbal remedies have been a cornerstone of Ayurveda for centuries. Tulsi (Holy Basil) is known as the 'queen of herbs' for its ability to reduce stress and boost immunity. Ashwagandha enhances energy levels and combats fatigue, while Giloy acts as a natural detoxifier and strengthens the body’s defense system. Including these herbs in teas, tonics, or supplements can significantly improve overall wellness and resistance against infections.",
    image:
      "https://publinestorage.blob.core.windows.net/3a4949e9-3629-478f-99ac-7a9376c68950/fim-23-86-ga.jpg",
  },
  {
    id: 3,
    title: "🧘 Mind-Body Balance with Ayurveda",
    date: "August 29, 2025",
    author: "Dr. Kavita Nair",
    excerpt:
      "Ayurveda connects mental health and physical wellness through practices like yoga, meditation, and mindful eating...",
    fullText:
      "Ayurveda recognizes that the mind and body are deeply connected. Stress, anxiety, and negative emotions can disrupt physical health, while poor lifestyle habits can harm mental well-being. To restore balance, Ayurveda prescribes yoga, meditation, pranayama (breathing exercises), and dietary adjustments. These practices reduce stress, enhance focus, improve digestion, and create harmony between mind and body.",
    image:
      "https://www.drjasnasayurveda.com/images/blog/image206.jpg",
  },
  {
    id: 4,
    title: "🥗 Ayurvedic Diet for Healthy Living",
    date: "August 15, 2025",
    author: "Dr. Meera Joshi",
    excerpt:
      "Food is medicine in Ayurveda. A balanced diet based on your dosha type is the foundation of good health...",
    fullText:
      "According to Ayurveda, food should not only nourish the body but also balance the mind and spirit. Each person’s constitution is governed by Vata, Pitta, or Kapha doshas. Eating foods suited for your dosha type promotes health, while imbalances cause illness. Ayurveda emphasizes seasonal eating, mindful meals, and fresh, natural ingredients.",
    image:
      "https://hiims.in/blog/wp-content/uploads/2025/07/Ayurvedic-Diet-Plan.jpg",
  },
  {
    id: 5,
    title: "🌸 Ayurveda for Stress Relief",
    date: "August 1, 2025",
    author: "Dr. Suresh Gupta",
    excerpt:
      "Stress affects both body and mind, but Ayurveda offers natural remedies like meditation, herbs, and massage...",
    fullText:
      "Ayurveda addresses stress holistically. Ashwagandha, Brahmi, and Jatamansi are known for calming the nervous system. Practices like Abhyanga (oil massage), meditation, yoga, and pranayama help reduce cortisol levels and promote relaxation. A calm mind leads to a healthy body and stronger immunity.",
    image:
      "https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 6,
    title: "💤 Better Sleep with Ayurveda",
    date: "July 20, 2025",
    author: "Dr. Pooja Desai",
    excerpt:
      "Insomnia and restless sleep are common in modern life, but Ayurveda offers effective natural solutions...",
    fullText:
      "Ayurveda suggests creating a calming bedtime routine: drinking warm milk with turmeric, applying oil massage (Shirodhara), and practicing meditation before sleep. Herbs like Ashwagandha and Tagar root help relax the mind. Avoiding heavy meals and screens at night ensures deeper, restorative sleep.",
    image:
      "https://cdn.shopify.com/s/files/1/0712/5783/files/Blog_Photo_600x600.png?v=1702594975",
  },
  {
    id: 7,
    title: "🍋 Detox with Ayurveda: Panchakarma",
    date: "July 5, 2025",
    author: "Dr. Ramesh Iyer",
    excerpt:
      "Panchakarma is a traditional Ayurvedic detoxification therapy that restores balance and rejuvenates the body...",
    fullText:
      "Panchakarma consists of five therapies: Vamana (therapeutic vomiting), Virechana (purgation), Basti (medicated enema), Nasya (nasal therapy), and Raktamokshana (blood purification). These therapies eliminate toxins, restore dosha balance, and improve digestion, immunity, and mental clarity.",
    image:
      "https://www.vedikroots.com/cdn/shop/articles/panchkarma_blog_banner_900x900_7f555b4d-71cd-4b58-8e32-9642c3d3ae19.webp?v=1742905421",
  },
  {
    id: 8,
    title: "👶 Ayurveda for Kids’ Health",
    date: "June 28, 2025",
    author: "Dr. Neha Kapoor",
    excerpt:
      "From immunity to digestion, Ayurveda offers safe and effective remedies for children’s wellness...",
    fullText:
      "Ayurveda emphasizes building a child’s immunity through natural foods, herbs, and lifestyle practices. Herbs like Giloy, Tulsi, and Chyawanprash strengthen the immune system. Massage with herbal oils helps in physical growth and better sleep. Ayurveda avoids overmedication and instead focuses on gentle remedies.",
    image:
      "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 9,
    title: "🌞 Ayurveda and Seasonal Routines (Ritucharya)",
    date: "June 10, 2025",
    author: "Dr. Manoj Patel",
    excerpt:
      "Ayurveda recommends different diets and lifestyles for each season to maintain health and prevent disease...",
    fullText:
      "Ritucharya is the seasonal routine prescribed in Ayurveda. For example, during summer (Pitta season), cooling foods like cucumber and coconut water are recommended. In winter (Kapha season), warming spices like ginger and cinnamon keep the body balanced. Adjusting lifestyle with seasons ensures long-term health.",
    image:
      "https://images.unsplash.com/photo-1501426026826-31c667bdf23d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 10,
    title: "🌿 Ayurveda and Skin Care",
    date: "May 30, 2025",
    author: "Dr. Ritu Malhotra",
    excerpt:
      "Ayurveda suggests natural remedies for glowing, healthy skin without chemicals...",
    fullText:
      "Skin health reflects internal health. Ayurveda recommends drinking plenty of water, eating fresh fruits, and applying herbal packs like turmeric, sandalwood, and neem. Regular Abhyanga (oil massage) nourishes the skin and improves circulation, giving a natural glow.",
    image:
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 11,
    title: "🧴 Ayurvedic Oils and Their Benefits",
    date: "May 12, 2025",
    author: "Dr. Deepak Menon",
    excerpt:
      "Different oils like sesame, coconut, and mustard are widely used in Ayurveda for healing...",
    fullText:
      "Abhyanga (oil massage) is a vital Ayurvedic practice. Sesame oil balances Vata, coconut oil cools Pitta, and mustard oil is best for Kapha. These oils relieve stress, improve skin health, and promote better blood circulation. Herbal oils with medicated herbs enhance therapeutic benefits.",
    image:
      "https://images.unsplash.com/photo-1514995669114-6081e934b693?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 12,
    title: "🍂 Ayurveda and Aging Gracefully",
    date: "April 25, 2025",
    author: "Dr. Anita Rao",
    excerpt:
      "Ayurveda provides natural ways to slow aging and improve vitality in later years...",
    fullText:
      "Aging is natural, but Ayurveda offers Rasayana therapies to slow down its effects. Herbs like Ashwagandha, Amla, and Shatavari rejuvenate the body. Yoga and meditation enhance mental clarity, while proper diet and Panchakarma therapies keep the body young and strong.",
    image:
      "https://scienceindiamag.in/wp-content/uploads/2025/01/shutterstock_1578407602-1024x683.jpg",
  },
];

function Blog() {
  const [expandedPost, setExpandedPost] = useState(null);

  const toggleExpand = (id) => {
    setExpandedPost(expandedPost === id ? null : id);
  };

  return (
    <div className="blog-container">
     <h1 className="blog-title">
             <img src={logo} alt="Logo" className="blog-inline-logo" />
  VediQ Blogs
 
</h1>
      <p className="blog-subtitle">
        Explore Ayurvedic wisdom, natural remedies, and lifestyle tips for a
        healthier life.
      </p>

      <div className="blog-grid">
        {blogPosts.map((post) => (
          <div className="blog-card" key={post.id}>
            <img src={post.image} alt={post.title} className="blog-image" />
            <div className="blog-content">
              <h2>{post.title}</h2>
              <p className="blog-meta">
                {post.date} | By {post.author}
              </p>

              <p className="blog-excerpt">
                {expandedPost === post.id ? post.fullText : post.excerpt}
              </p>

              <button
                className="read-more"
                onClick={() => toggleExpand(post.id)}
              >
                {expandedPost === post.id ? "Show Less" : "Read More"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Blog;
