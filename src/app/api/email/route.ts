import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

export async function POST(req: Request) {
  try {
    const body = await req.json()

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    )

    const { assunto, prefeitura_id } = body

    const { data, error } = await supabase
      .from('oficios')
      .insert([
        {
          prefeitura_id,
          assunto,
          status: 'Recebido',
          data_recebimento: new Date().toISOString()
        }
      ])
      .select()

    if (error) {
      console.error('ERRO SUPABASE:', error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ success: true, data })

  } catch (error) {
    console.error('ERRO GERAL:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : error },
      { status: 500 }
    )
  }
}