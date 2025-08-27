interface Article {
    title: string
    content: string
    author: string,
    date: Date
    readCount: number
}

interface CreateArtleOpt {
    title: string
    content: string
    author?: string,
    date?: Date
    readCount?: number 
}

/**
 * 将Article接口转换成CreateArtleOpt
 * 
 */

type Optionals<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>

type CreateArtleOptions = Optionals<Article, 'author' | 'date' | 'readCount'>


function createArtle (options: CreateArtleOptions) {
    
} 