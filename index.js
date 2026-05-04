const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = 'https://szqjhdvpujsuopklolsf.supabase.co'
const supabaseKey = 'sb_publishable__TRHtf7V-WudI4UzoXo2xw_msWaEUIr'

const supabase = createClient(supabaseUrl, supabaseKey)

async function obtenerEstudiantes() {
  const { data, error } = await supabase
    .from('Estudiantes') // ✔️ esto está bien (coincide con tu tabla)
    .select('*')

  if (error) {
    console.log('Error:', error)
  } else {
    console.log('Datos:', data)
  }
}

obtenerEstudiantes()