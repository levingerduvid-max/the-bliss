export type Role = "owner" | "editor";

export type Profile = {
  id: string;
  email: string;
  full_name: string | null;
  role: Role;
  created_at: string;
};

export type EventRow = {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  event_date: string | null;
  event_time: string;
  location: string;
  price: string | null;
  spots_total: number;
  registrations_count: number;
  registration_url: string | null;
  image_url: string | null;
  featured: boolean;
  sold_out: boolean;
  gallery: string[];
  created_at: string;
  updated_at: string;
};

export type EventRegistration = {
  id: string;
  event_id: string;
  name: string;
  email: string;
  phone: string | null;
  party_size: number;
  notes: string | null;
  paid: boolean;
  paid_at: string | null;
  created_at: string;
};

export type CompetitionStatus = "upcoming" | "open" | "past";

export type CompetitionRow = {
  id: string;
  slug: string;
  title: string;
  status: CompetitionStatus;
  category: string;
  competition_date: string | null;
  location: string;
  prize: string | null;
  description: string;
  image_url: string | null;
  registrations_count: number;
  created_at: string;
  updated_at: string;
};

export type CompetitionRegistration = {
  id: string;
  competition_id: string;
  team_name: string | null;
  contact_name: string;
  email: string;
  phone: string | null;
  members: string | null;
  notes: string | null;
  created_at: string;
};

export type PastWinner = {
  id: string;
  event_label: string;
  winner: string;
  detail: string | null;
  created_at: string;
};

export type PodcastEpisodeRow = {
  id: string;
  slug: string;
  number: number;
  title: string;
  description: string;
  episode_date: string;
  duration: string | null;
  thumbnail_url: string | null;
  video_url: string | null;
  created_at: string;
  updated_at: string;
};

export type GalleryItemRow = {
  id: string;
  category: string;
  image_url: string;
  caption: string;
  created_at: string;
};

export type ServiceColor = "blue" | "purple" | "orange" | "lime";

export type ServiceRow = {
  id: string;
  slug: string;
  name: string;
  tagline: string | null;
  description: string;
  icon_name: string;
  color: ServiceColor;
  image_url: string | null;
  offerings: string[];
  cta_label: string;
  display_order: number;
  created_at: string;
  updated_at: string;
};

export type TestimonialRow = {
  id: string;
  name: string;
  role: string | null;
  quote: string;
  avatar_url: string | null;
  display_order: number;
  created_at: string;
};

export type StaffRow = {
  id: string;
  name: string;
  role: string | null;
  bio: string | null;
  photo_url: string | null;
  display_order: number;
  created_at: string;
};

export type SponsorRow = {
  id: string;
  name: string;
  logo_url: string | null;
  website_url: string | null;
  display_order: number;
  created_at: string;
};

export type NewsletterSubscriber = {
  id: string;
  email: string;
  created_at: string;
};
