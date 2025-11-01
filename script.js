document.addEventListener("DOMContentLoaded", () => {
  lucide.createIcons();

  const blogPosts = [
    {
      id: 1,
      title: "Understanding Photosynthesis",
      category: "Science",
      excerpt: "Learn how plants convert sunlight into energy through this fascinating natural process...",
      author: "Sarah Johnson",
      date: "Oct 28, 2025",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=800&h=400&fit=crop"
    },
    {
      id: 2,
      title: "Getting Started with Python",
      category: "Coding",
      excerpt: "A beginner's guide to one of the most popular programming languages in the world...",
      author: "Mike Chen",
      date: "Oct 27, 2025",
      readTime: "8 min read",
      image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800&h=400&fit=crop"
    },
    {
      id: 3,
      title: "Time Management Tips for Students",
      category: "Lifestyle",
      excerpt: "Boost your productivity with these proven strategies for managing your study time effectively...",
      author: "Emma Davis",
      date: "Oct 26, 2025",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&h=400&fit=crop"
    },
    {
      id: 4,
      title: "The Solar System Explained",
      category: "Science",
      excerpt: "Explore the planets, moons, and other celestial bodies that make up our cosmic neighborhood...",
      author: "Dr. James Wilson",
      date: "Oct 25, 2025",
      readTime: "10 min read",
      image: "https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=800&h=400&fit=crop"
    },
    {
      id: 5,
      title: "Building Your First Website",
      category: "Coding",
      excerpt: "Step-by-step tutorial on creating a simple website using HTML, CSS, and JavaScript...",
      author: "Alex Turner",
      date: "Oct 24, 2025",
      readTime: "12 min read",
      image: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&h=400&fit=crop"
    },
    {
      id: 6,
      title: "Healthy Study Habits",
      category: "Lifestyle",
      excerpt: "Discover the connection between physical wellness and academic performance...",
      author: "Lisa Martinez",
      date: "Oct 23, 2025",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=400&fit=crop"
    }
  ];

  const categories = [
    { name: "All", color: "", icon: "book-open" },
    { name: "Science", color: "bg-blue", icon: "book-open" },
    { name: "Coding", color: "bg-green", icon: "code" },
    { name: "Lifestyle", color: "bg-pink", icon: "heart" }
  ];

  const blogContainer = document.getElementById("blogContainer");
  const searchInput = document.getElementById("searchInput");
  const categoryButtons = document.getElementById("categoryButtons");
  const noResults = document.getElementById("noResults");

  let selectedCategory = "All";

  // Render category buttons
  categories.forEach(cat => {
    const btn = document.createElement("button");
    btn.className = "category-btn";
    btn.innerHTML = `<i data-lucide="${cat.icon}" class="icon-small"></i>${cat.name}`;
    btn.addEventListener("click", () => {
      selectedCategory = cat.name;
      document.querySelectorAll(".category-btn").forEach(b => b.classList.remove("active", "bg-purple", "bg-blue", "bg-green", "bg-pink"));
      btn.classList.add("active");
      if (cat.color) btn.classList.add(cat.color);
      renderPosts();
    });
    if (cat.name === "All") btn.classList.add("active", "bg-purple");
    categoryButtons.appendChild(btn);
  });
  lucide.createIcons();

  // Render posts
  function renderPosts() {
    const searchTerm = searchInput.value.toLowerCase();
    const filtered = blogPosts.filter(post => {
      const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
      const matchesSearch = post.title.toLowerCase().includes(searchTerm) ||
                            post.excerpt.toLowerCase().includes(searchTerm);
      return matchesCategory && matchesSearch;
    });

    blogContainer.innerHTML = "";
    if (filtered.length === 0) {
      noResults.classList.remove("hidden");
      return;
    } else {
      noResults.classList.add("hidden");
    }

    filtered.forEach(post => {
      const div = document.createElement("article");
      div.className = "blog-card";
      const categoryColor = categories.find(c => c.name === post.category)?.color || "bg-purple";
      div.innerHTML = `
        <div class="relative">
          <img src="${post.image}" alt="${post.title}">
          <div class="category-tag ${categoryColor}">
            <i data-lucide="tag" class="icon-small"></i>${post.category}
          </div>
        </div>
        <div class="blog-content">
          <h2 class="blog-title">${post.title}</h2>
          <p class="blog-excerpt">${post.excerpt}</p>
          <div class="blog-meta">
            <span><i data-lucide="user" class="icon-small"></i> ${post.author}</span>
            <span><i data-lucide="calendar" class="icon-small"></i> ${post.date} • <span style="color:#4f46e5">${post.readTime}</span></span>
          </div>
        </div>`;
      blogContainer.appendChild(div);
    });
    lucide.createIcons();
  }

  renderPosts();

  // Search functionality
  searchInput.addEventListener("input", renderPosts);
});
