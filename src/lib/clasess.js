import { supabase } from "./supabase";

export async function getClasses() {
  let query = supabase.from("classes").select("*").order("start_time");
  const { data, error } = await query;
  if (error) {
    throw error;
  }
  return data;
}

export async function getClassesByField(field) {
  let query = await supabase.from("classes").select("*");
  if (query) query = query.eq("field", field);
  const { data, error } = query;
  if (error) {
    console.log(error);
  }
  return data ?? [];
}

export async function createClasses(payload) {
  let { data, error } = await supabase
    .from("classes")
    .insert(payload)
    .select()
    .single();

  if (error) {
    throw error;
  }
  return data;
}

export async function updateClasses(id, status) {
  let { error } = await supabase
    .from("classes")
    .update({ status })
    .eq("id", id);

  if (error) {
    throw error;
  }
}

export async function deleteClasses(id) {
  let { error } = await supabase.from("classes").delete().eq("id", id);

  if (error) {
    throw error;
  }
}
