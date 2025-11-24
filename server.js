const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;
    
    console.log('📩 Mensaje recibido:', message);
    
    // Llamada a Ollama con Gemma2 2B (versión ligera)
    const response = await axios.post('http://localhost:11434/api/generate', {
      model: 'gemma2:2b',  // ← CAMBIO AQUÍ
      prompt: message,
      stream: false
    }, {
      timeout: 60000
    });
    
    console.log('🤖 Respuesta de IA:', response.data.response);
    
    res.json({ response: response.data.response });
    
  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
    res.status(500).json({ 
      error: 'Error al comunicarse con Ollama',
      details: error.response?.data || error.message 
    });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor backend corriendo en http://localhost:${PORT}`);
  console.log('✅ Usando modelo: gemma2:2b (ligero)');
});