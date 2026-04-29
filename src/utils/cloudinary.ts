/**
 * Configuração de upload para Cloudinary (Unsigned Upload)
 *
 * Para usar em produção:
 * 1. Crie uma conta em https://cloudinary.com (plano grátis)
 * 2. Vá em Settings → Upload → Add upload preset
 * 3. Defina como "Unsigned" e configure pasta/transformações
 * 4. Substitua os valores abaixo OU use variáveis de ambiente do Vite:
 *    - VITE_CLOUDINARY_CLOUD_NAME
 *    - VITE_CLOUDINARY_UPLOAD_PRESET
 */

export const CLOUDINARY_CONFIG = {
  cloudName: (import.meta.env.VITE_CLOUDINARY_CLOUD_NAME as string) || "mural-ms-demo",
  uploadPreset: (import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET as string) || "mural_ms_unsigned",
  folder: "mural-ms/anuncios",
};

export type UploadResult = {
  url: string;
  publicId: string;
  width: number;
  height: number;
};

/**
 * Faz upload de um arquivo para o Cloudinary usando unsigned upload preset.
 * Retorna a URL segura (HTTPS) da imagem.
 */
export async function uploadToCloudinary(file: File): Promise<UploadResult> {
  const { cloudName, uploadPreset, folder } = CLOUDINARY_CONFIG;

  // Validação básica antes de enviar
  if (!file.type.startsWith("image/")) {
    throw new Error("O arquivo selecionado não é uma imagem.");
  }
  // Limite de 10 MB por imagem
  const maxSizeBytes = 10 * 1024 * 1024;
  if (file.size > maxSizeBytes) {
    throw new Error("A imagem é muito grande. Tamanho máximo: 10 MB.");
  }

  // Modo demo: se o cloudName for o padrão de demonstração, simulamos o upload
  // criando uma URL local (objectURL). Em produção, configure as env vars.
  const isDemoMode = cloudName === "mural-ms-demo";
  if (isDemoMode) {
    return await simulateUpload(file);
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", uploadPreset);
  formData.append("folder", folder);

  const endpoint = `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`;

  let response: Response;
  try {
    response = await fetch(endpoint, {
      method: "POST",
      body: formData,
    });
  } catch {
    throw new Error("Falha ao conectar com o servidor de imagens. Verifique sua internet.");
  }

  if (!response.ok) {
    let mensagem = "Erro ao enviar imagem para o Cloudinary.";
    try {
      const erro = await response.json();
      if (erro?.error?.message) mensagem = erro.error.message;
    } catch {
      /* ignora */
    }
    throw new Error(mensagem);
  }

  const data = await response.json();
  return {
    url: data.secure_url as string,
    publicId: data.public_id as string,
    width: data.width as number,
    height: data.height as number,
  };
}

/**
 * Modo demo: simula upload com Promise + objectURL.
 * Útil em desenvolvimento sem configurar Cloudinary.
 */
async function simulateUpload(file: File): Promise<UploadResult> {
  // Simula latência de rede (entre 600 ms e 1.4 s)
  const delay = 600 + Math.random() * 800;
  await new Promise((resolve) => setTimeout(resolve, delay));

  // Pequena chance de erro simulado para testar UX (5%)
  if (Math.random() < 0.05) {
    throw new Error("Erro simulado de upload. Tente novamente.");
  }

  const objectUrl = URL.createObjectURL(file);
  return {
    url: objectUrl,
    publicId: `demo_${Date.now()}_${file.name}`,
    width: 0,
    height: 0,
  };
}

/**
 * Calcula limite de fotos por plano do usuário.
 */
export function getLimiteFotos(plano: "GRATUITO" | "BASICO" | "DESTAQUE"): number {
  switch (plano) {
    case "DESTAQUE":
      return 10;
    case "BASICO":
      return 5;
    default:
      return 2;
  }
}
