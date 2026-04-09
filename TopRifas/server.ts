import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

// Endpoint para gerar código PIX (simulado para desenvolvimento)
app.post('/api/pix/receive', (req, res) => {
  try {
    const { amount, description, external_id, payer_name, payer_email, payer_cpf, payer_phone } = req.body

    // Gerar código PIX fake/simulado para desenvolvimento
    const pixCode = `00020126580014BR.GOV.BCB.PIX0136${external_id}5204000053039865406${amount.toFixed(2).replace('.', '')}5802BR5913Top Rifas6009SAO PAULO62290525${Date.now()}6304ABCD`

    res.json({
      pix: { code: pixCode },
      status: "pending"
    })
  } catch (error) {
    console.error('Erro ao gerar PIX:', error)
    res.status(500).json({ error: 'Erro interno do servidor' })
  }
})

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`)
})