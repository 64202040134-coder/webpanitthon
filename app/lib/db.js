import { supabase, isSupabaseConfigured } from "./supabase";
import { newsItems as initialMockNews } from "./data";

// In-memory news store for mock fallback CRUD operations
let mockNews = [...initialMockNews];

// Fetch all news
export async function getNews() {
  if (!isSupabaseConfigured) {
    console.warn("Supabase is not configured. Using Mock Data.");
    return [...mockNews].sort((a, b) => new Date(b.date) - new Date(a.date));
  }

  try {
    const { data, error } = await supabase
      .from("news")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching news from Supabase:", error.message, "|", error.code, "|", error.hint);
      return mockNews;
    }

    return data.map((item) => ({
      id: item.id,
      title: item.title,
      content: item.content,
      category: item.category,
      image: item.image_url || "/placeholder-news-1.jpg",
      file_url: item.file_url,
      date: item.created_at,
      excerpt: item.content ? item.content.slice(0, 150) + (item.content.length > 150 ? "..." : "") : "",
    }));
  } catch (err) {
    console.error("Supabase news fetch exception:", err);
    return mockNews;
  }
}

// Fetch single news by ID
export async function getNewsById(id) {
  const newsId = Number(id);

  if (!isSupabaseConfigured) {
    console.warn("Supabase is not configured. Using Mock Data.");
    return mockNews.find((item) => item.id === newsId) || null;
  }

  try {
    const { data, error } = await supabase
      .from("news")
      .select("*")
      .eq("id", newsId)
      .single();

    if (error) {
      console.error(`Error fetching news ${id} from Supabase:`, error.message, "|", error.code);
      return mockNews.find((item) => item.id === newsId) || null;
    }

    return {
      id: data.id,
      title: data.title,
      content: data.content,
      category: data.category,
      image: data.image_url || "/placeholder-news-1.jpg",
      file_url: data.file_url,
      date: data.created_at,
      excerpt: data.content ? data.content.slice(0, 150) + (data.content.length > 150 ? "..." : "") : "",
    };
  } catch (err) {
    console.error("Supabase news fetch by id exception:", err);
    return mockNews.find((item) => item.id === newsId) || null;
  }
}

// Create new news item
export async function createNewsItem(newsData) {
  if (!isSupabaseConfigured) {
    console.warn("Supabase is not configured. Mocking insert.");
    const newItem = {
      id: Math.floor(Math.random() * 1000000),
      title: newsData.title,
      content: newsData.content,
      category: newsData.category,
      image: newsData.image_url || "/placeholder-news-1.jpg",
      file_url: newsData.file_url || null,
      date: new Date().toISOString(),
      excerpt: newsData.content.slice(0, 150) + (newsData.content.length > 150 ? "..." : ""),
    };
    mockNews.unshift(newItem);
    return { data: newItem, error: null };
  }

  try {
    const { data, error } = await supabase
      .from("news")
      .insert([
        {
          title: newsData.title,
          content: newsData.content,
          category: newsData.category,
          image_url: newsData.image_url || null,
          file_url: newsData.file_url || null,
        },
      ])
      .select()
      .single();

    return { data, error };
  } catch (err) {
    return { data: null, error: err };
  }
}

// Update existing news item
export async function updateNewsItem(id, newsData) {
  const newsId = Number(id);

  if (!isSupabaseConfigured) {
    console.warn("Supabase is not configured. Mocking update.");
    const idx = mockNews.findIndex((item) => item.id === newsId);
    if (idx !== -1) {
      mockNews[idx] = {
        ...mockNews[idx],
        title: newsData.title,
        content: newsData.content,
        category: newsData.category,
        image: newsData.image_url || mockNews[idx].image,
        file_url: newsData.file_url !== undefined ? newsData.file_url : mockNews[idx].file_url,
      };
      return { data: mockNews[idx], error: null };
    }
    return { data: null, error: new Error("News not found in mock store") };
  }

  try {
    const { data, error } = await supabase
      .from("news")
      .update({
        title: newsData.title,
        content: newsData.content,
        category: newsData.category,
        image_url: newsData.image_url,
        file_url: newsData.file_url,
      })
      .eq("id", newsId)
      .select()
      .single();

    return { data, error };
  } catch (err) {
    return { data: null, error: err };
  }
}

// Delete news item
export async function deleteNewsItem(id) {
  const newsId = Number(id);

  if (!isSupabaseConfigured) {
    console.warn("Supabase is not configured. Mocking delete.");
    const idx = mockNews.findIndex((item) => item.id === newsId);
    if (idx !== -1) {
      mockNews.splice(idx, 1);
      return { error: null };
    }
    return { error: new Error("News not found in mock store") };
  }

  try {
    const { error } = await supabase
      .from("news")
      .delete()
      .eq("id", newsId);

    return { error };
  } catch (err) {
    return { error: err };
  }
}

// Upload file to Supabase Storage
export async function uploadFile(file, bucketName = "news-assets") {
  if (!isSupabaseConfigured) {
    console.warn("Supabase is not configured. Mocking file upload.");
    // Simulate a successful upload by returning a data URL or dummy path
    return { publicUrl: "/placeholder-news-1.jpg", error: null };
  }

  try {
    const fileExt = file.name.split(".").pop();
    const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
    const filePath = `${fileName}`;

    const { data, error } = await supabase.storage
      .from(bucketName)
      .upload(filePath, file);

    if (error) {
      return { publicUrl: null, error };
    }

    const { data: { publicUrl } } = supabase.storage
      .from(bucketName)
      .getPublicUrl(filePath);

    return { publicUrl, error: null };
  } catch (err) {
    return { publicUrl: null, error: err };
  }
}
