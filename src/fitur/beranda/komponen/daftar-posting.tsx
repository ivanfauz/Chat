'use client'

import { useState } from 'react'
import { KartuPosting } from '../komponen/kartu-posting'
import { Posting } from '../../../tipe'

interface PropsDaftarPosting {
  posting: Posting[]
}

export function DaftarPosting({ posting }: PropsDaftarPosting) {
  if (posting.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">Belum ada posting untuk ditampilkan</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {posting.map((item) => (
        <KartuPosting 
          key={item.id} 
          posting={item}
        />
      ))}
    </div>
  )
}