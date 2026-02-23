'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export default function Home() {
  const [mensagem, setMensagem] = useState('Carregando...')

  useEffect(() => {
    async function testar() {
      console.log('Testando conexão...')

      const { data, error } = await supabase.auth.getSession()

      console.log('Resposta:', data, error)

      if (error) {
        setMensagem('Erro de conexão')
      } else {
        setMensagem('Conectado com sucesso 🚀')
      }
    }

    testar()
  }, [])

  return (
    <div>
      <h1>Sistema de Protocolo</h1>
      <p>{mensagem}</p>
    </div>
  )
}
