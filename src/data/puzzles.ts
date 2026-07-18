import { Puzzle } from '../types';

export const puzzlesData: Puzzle[] = [
  {
    id: 'sun-rainbow',
    name: 'Pelangi & Matahari Ceria',
    description: 'Bantu Leo menyusun pelangi yang indah dan matahari yang tersenyum cerah!',
    category: 'Farm',
    bgImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCuAJfsC-A1BYyrIKPedABoofesC9Qoasqs8dzLMlDxZKAr9A7m7Q94LzncKca3AflYP5yQEUGyQGts7HdBO3dJfuKOtPW5saavFw6TNX-IgHRR1mWWZLkAM1T3cMykxYD3jBZ8rCGwK9bzHeUrMbdrKCKpla39SOmnrpboI211fupEOivjT2877sg2W77QMtjYj_MaF3OgzV18A0dIUIB-YXfnurmmsjCzJ9-nUfarITNfVpqswg-o',
    difficulty: 'Mudah',
    locked: false,
    levelRequired: 1,
    pieces: [
      {
        id: 'sun-rainbow-0',
        name: 'Matahari Senyum',
        targetSlot: 0,
        currentSlot: null, // To represent standard starting state
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBC_4AafXg0QFFHw60UcKNI0zN25ckRZwsFzrRM9mlkxFYi-sqkDqKhNtBGwbevtPjy0TlQzktllFKducUYudZa4Lkrlatx4Z_ym3b6pS0UxyYrh_AK8HSMqdXmfNtTolAD02u4fKyOp0AxzMzhSRulw5L_R7dfOkIj_Dy3fWumxoJrh3AWBk156vfxYNQ9HGftT8sEPFQRtKnuOH7WhxdqabTQLctMjPPx-XNZGkjp-IXemnh-ADZ2',
        rotation: -6,
        bgPosition: '0% 0%',
        bgSize: '200% 200%',
        dataAlt: 'Matahari kartun yang tersenyum'
      },
      {
        id: 'sun-rainbow-1',
        name: 'Lengkungan Atas Pelangi',
        targetSlot: 1,
        currentSlot: 1, // Pre-placed for Level 5 match!
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuARmLnHdnU3fZ4XOU7pr-_6mfOBxJPh9kZkW31q966-xCTMfnVDDmDIHW3Xeqg8ySXhvD4GBlFDZszna5pVsLjh88r2D0ukzrCVCrhjzU4CCSYlhpe3XQeuXr7VR_YTNc4Ha7U5Ia8QkSh_Km25YXKckRL7YzeY4sX5IHmsGorRNZh5oo4q8WwDpTDAF4mk0ztuByBjbm8NZ4gouVlIHP83QZJtqObEOs1kidykkrftaqhWwwR5cQqZ',
        rotation: 0,
        bgPosition: '100% 0%',
        bgSize: '200% 200%',
        dataAlt: 'Kanan atas awan dan pelangi'
      },
      {
        id: 'sun-rainbow-2',
        name: 'Awan Putih Lembut',
        targetSlot: 2,
        currentSlot: 2, // Pre-placed for Level 5 match!
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAdJKhsTBSzixHGVv8JQOK9bByOgIFXOfg6fIUqGSpj_bkeTa3FqJPRGOoGgTVZ8rCY72fofDdET0ezOy-8HmTNtmysEx2mHeqkgkcS-vmSMxsuuGT4D3nf2hN3jUSonamPxTIqVL0PcYMfztgtGzjL0d-q9xMZh1s2ASbBxzqAaZY1nJshjfn7sPfFzFydXk1g9ovei2qRxtoupyBzR1EwV2yEc2z10G1QXXHx_DFDqIxfrzdg437w',
        rotation: 0,
        bgPosition: '0% 100%',
        bgSize: '200% 200%',
        dataAlt: 'Kiri bawah awan empuk'
      },
      {
        id: 'sun-rainbow-3',
        name: 'Ekor Pelangi Berwarna',
        targetSlot: 3,
        currentSlot: null, // To represent standard starting state
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD5jkfdbwgrYBy19oyjDMtQ-mDkTNuuAx45nJVijP_mUS0cV-NSgDZQjKXovNT-4UjsBpduOFK3L5m9fY5zLUpbKnZm0r18CayJRhqwg74kG1nS82B0kLuxXVTQrkrpkpFExnWAmiJlpOKOpQA2U8qThMb-PU5iVYP_bosE6pINqYCWBm8XNLOl20JFFLW9D33RmJRoMues3oJj4sm5kdLHyRtUlljaiMBdZmgyM2RkTO2Jy01CvACs',
        rotation: 12,
        bgPosition: '100% 100%',
        bgSize: '200% 200%',
        dataAlt: 'Kanan bawah ujung pelangi'
      }
    ]
  },
  {
    id: 'farmyard',
    name: 'Peternakan Ceria',
    description: 'Selamat datang di peternakan! Mari kumpulkan sapi, domba, dan traktor merah.',
    category: 'Farm',
    bgImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkvDlAs6L8HWxsUTij7hfT1QgKhiMQhPBCxIsh5YiSc-lcW5zJFNrqGCBNTHE05_I8icPDdYphU1tM0qCi9ICb5b-q2ZYGvFvQlZxkw7Dadtqvih8V8UyNEnDY7tvumDwfwVzVe2g_NG7xbEjBE17M8ZZ6xqsens5JqkMp0IM2RFEA8YlF2qETryVCay1Qfps6Oh2mTVTHb3hDyYxYO_xb_Ytd_HcP_M20kmosCejMYe0hoYqIThHj',
    difficulty: 'Mudah',
    locked: false,
    levelRequired: 1,
    pieces: [
      {
        id: 'farmyard-0',
        name: 'Traktor & Sapi',
        targetSlot: 0,
        currentSlot: null,
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkvDlAs6L8HWxsUTij7hfT1QgKhiMQhPBCxIsh5YiSc-lcW5zJFNrqGCBNTHE05_I8icPDdYphU1tM0qCi9ICb5b-q2ZYGvFvQlZxkw7Dadtqvih8V8UyNEnDY7tvumDwfwVzVe2g_NG7xbEjBE17M8ZZ6xqsens5JqkMp0IM2RFEA8YlF2qETryVCay1Qfps6Oh2mTVTHb3hDyYxYO_xb_Ytd_HcP_M20kmosCejMYe0hoYqIThHj',
        rotation: 8,
        bgPosition: '0% 0%',
        bgSize: '200% 200%',
        dataAlt: 'Bagian kiri atas peternakan'
      },
      {
        id: 'farmyard-1',
        name: 'Gudang Merah',
        targetSlot: 1,
        currentSlot: null,
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkvDlAs6L8HWxsUTij7hfT1QgKhiMQhPBCxIsh5YiSc-lcW5zJFNrqGCBNTHE05_I8icPDdYphU1tM0qCi9ICb5b-q2ZYGvFvQlZxkw7Dadtqvih8V8UyNEnDY7tvumDwfwVzVe2g_NG7xbEjBE17M8ZZ6xqsens5JqkMp0IM2RFEA8YlF2qETryVCay1Qfps6Oh2mTVTHb3hDyYxYO_xb_Ytd_HcP_M20kmosCejMYe0hoYqIThHj',
        rotation: -4,
        bgPosition: '100% 0%',
        bgSize: '200% 200%',
        dataAlt: 'Bagian kanan atas peternakan'
      },
      {
        id: 'farmyard-2',
        name: 'Babi Lucu & Pagar',
        targetSlot: 2,
        currentSlot: null,
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkvDlAs6L8HWxsUTij7hfT1QgKhiMQhPBCxIsh5YiSc-lcW5zJFNrqGCBNTHE05_I8icPDdYphU1tM0qCi9ICb5b-q2ZYGvFvQlZxkw7Dadtqvih8V8UyNEnDY7tvumDwfwVzVe2g_NG7xbEjBE17M8ZZ6xqsens5JqkMp0IM2RFEA8YlF2qETryVCay1Qfps6Oh2mTVTHb3hDyYxYO_xb_Ytd_HcP_M20kmosCejMYe0hoYqIThHj',
        rotation: -10,
        bgPosition: '0% 100%',
        bgSize: '200% 200%',
        dataAlt: 'Bagian kiri bawah peternakan'
      },
      {
        id: 'farmyard-3',
        name: 'Kolam Bebek & Domba',
        targetSlot: 3,
        currentSlot: null,
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkvDlAs6L8HWxsUTij7hfT1QgKhiMQhPBCxIsh5YiSc-lcW5zJFNrqGCBNTHE05_I8icPDdYphU1tM0qCi9ICb5b-q2ZYGvFvQlZxkw7Dadtqvih8V8UyNEnDY7tvumDwfwVzVe2g_NG7xbEjBE17M8ZZ6xqsens5JqkMp0IM2RFEA8YlF2qETryVCay1Qfps6Oh2mTVTHb3hDyYxYO_xb_Ytd_HcP_M20kmosCejMYe0hoYqIThHj',
        rotation: 6,
        bgPosition: '100% 100%',
        bgSize: '200% 200%',
        dataAlt: 'Bagian kanan bawah peternakan'
      }
    ]
  },
  {
    id: 'jungle-adventure',
    name: 'Petualangan Hutan',
    description: 'Jelajahi pepohonan hijau lebat dan temukan hewan-hewan tersembunyi bersama Leo!',
    category: 'Jungle',
    bgImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDvofsP8JEngaud7nju8AX1LIkukCddgz695BPbR0195YinaXbihCF5eUrnILNOH2I6j42q6ofrdOjLiU9c__cQJFg85eFAaZFE_KbZOqvpYmasMkATPp436W56GTDffO78fKAf9dZyyM6uI1zAhw0LuVr7Fp6sbF6KpwMTd5QAoTdpItMbRn7SYk6rYaap48buEamWeFJt1TPaeEAkco_l1eX26hrTpkPmrN4D6O5LmO-d_tH8w1ir',
    difficulty: 'Sedang',
    locked: false,
    levelRequired: 1,
    pieces: [
      {
        id: 'jungle-0',
        name: 'Burung Macaw Hutan',
        targetSlot: 0,
        currentSlot: null,
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDvofsP8JEngaud7nju8AX1LIkukCddgz695BPbR0195YinaXbihCF5eUrnILNOH2I6j42q6ofrdOjLiU9c__cQJFg85eFAaZFE_KbZOqvpYmasMkATPp436W56GTDffO78fKAf9dZyyM6uI1zAhw0LuVr7Fp6sbF6KpwMTd5QAoTdpItMbRn7SYk6rYaap48buEamWeFJt1TPaeEAkco_l1eX26hrTpkPmrN4D6O5LmO-d_tH8w1ir',
        rotation: -8,
        bgPosition: '0% 0%',
        bgSize: '200% 200%',
        dataAlt: 'Burung Macaw kiri atas'
      },
      {
        id: 'jungle-1',
        name: 'Monyet Bergelantungan',
        targetSlot: 1,
        currentSlot: null,
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDvofsP8JEngaud7nju8AX1LIkukCddgz695BPbR0195YinaXbihCF5eUrnILNOH2I6j42q6ofrdOjLiU9c__cQJFg85eFAaZFE_KbZOqvpYmasMkATPp436W56GTDffO78fKAf9dZyyM6uI1zAhw0LuVr7Fp6sbF6KpwMTd5QAoTdpItMbRn7SYk6rYaap48buEamWeFJt1TPaeEAkco_l1eX26hrTpkPmrN4D6O5LmO-d_tH8w1ir',
        rotation: 12,
        bgPosition: '100% 0%',
        bgSize: '200% 200%',
        dataAlt: 'Monyet kanan atas'
      },
      {
        id: 'jungle-2',
        name: 'Harimau & Semak',
        targetSlot: 2,
        currentSlot: null,
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDvofsP8JEngaud7nju8AX1LIkukCddgz695BPbR0195YinaXbihCF5eUrnILNOH2I6j42q6ofrdOjLiU9c__cQJFg85eFAaZFE_KbZOqvpYmasMkATPp436W56GTDffO78fKAf9dZyyM6uI1zAhw0LuVr7Fp6sbF6KpwMTd5QAoTdpItMbRn7SYk6rYaap48buEamWeFJt1TPaeEAkco_l1eX26hrTpkPmrN4D6O5LmO-d_tH8w1ir',
        rotation: -4,
        bgPosition: '0% 100%',
        bgSize: '200% 200%',
        dataAlt: 'Harimau kiri bawah'
      },
      {
        id: 'jungle-3',
        name: 'Sungai Berliku',
        targetSlot: 3,
        currentSlot: null,
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDvofsP8JEngaud7nju8AX1LIkukCddgz695BPbR0195YinaXbihCF5eUrnILNOH2I6j42q6ofrdOjLiU9c__cQJFg85eFAaZFE_KbZOqvpYmasMkATPp436W56GTDffO78fKAf9dZyyM6uI1zAhw0LuVr7Fp6sbF6KpwMTd5QAoTdpItMbRn7SYk6rYaap48buEamWeFJt1TPaeEAkco_l1eX26hrTpkPmrN4D6O5LmO-d_tH8w1ir',
        rotation: 6,
        bgPosition: '100% 100%',
        bgSize: '200% 200%',
        dataAlt: 'Sungai kanan bawah'
      }
    ]
  },
  {
    id: 'ocean-wonders',
    name: 'Keajaiban Lautan',
    description: 'Menyelamlah ke terumbu karang yang penuh warna dan temukan kapal selam kuning!',
    category: 'Ocean',
    bgImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAm7SaOeGiAL2si-uL_RJ5PGsT9GeneKywSIzeIFEnLV9fLLPLC0HRXoM7mScQeIrGGGWVNg7NZ-sPWihc6REVy-jb3vGRUUWYffImXXpIeb1w26zDDY410JPyANqv3s1VzoXS_jpPvr9H9ZMr0KI1Kv3vFLJaMI4ZbINMOp7wCeJ6wP3WJDWR2ByVt6IWahr8L6E5Gqbg2cJ8LtTCToqkBn9yVQkAz1voUKke1mfuk3M075sPyOi8F',
    difficulty: 'Sulit',
    locked: true,
    levelRequired: 4,
    pieces: [
      {
        id: 'ocean-0',
        name: 'Gelembung & Ikan Badut',
        targetSlot: 0,
        currentSlot: null,
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAm7SaOeGiAL2si-uL_RJ5PGsT9GeneKywSIzeIFEnLV9fLLPLC0HRXoM7mScQeIrGGGWVNg7NZ-sPWihc6REVy-jb3vGRUUWYffImXXpIeb1w26zDDY410JPyANqv3s1VzoXS_jpPvr9H9ZMr0KI1Kv3vFLJaMI4ZbINMOp7wCeJ6wP3WJDWR2ByVt6IWahr8L6E5Gqbg2cJ8LtTCToqkBn9yVQkAz1voUKke1mfuk3M075sPyOi8F',
        rotation: -12,
        bgPosition: '0% 0%',
        bgSize: '200% 200%',
        dataAlt: 'Kiri atas kapal selam'
      },
      {
        id: 'ocean-1',
        name: 'Kura-kura Laut',
        targetSlot: 1,
        currentSlot: null,
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAm7SaOeGiAL2si-uL_RJ5PGsT9GeneKywSIzeIFEnLV9fLLPLC0HRXoM7mScQeIrGGGWVNg7NZ-sPWihc6REVy-jb3vGRUUWYffImXXpIeb1w26zDDY410JPyANqv3s1VzoXS_jpPvr9H9ZMr0KI1Kv3vFLJaMI4ZbINMOp7wCeJ6wP3WJDWR2ByVt6IWahr8L6E5Gqbg2cJ8LtTCToqkBn9yVQkAz1voUKke1mfuk3M075sPyOi8F',
        rotation: 15,
        bgPosition: '100% 0%',
        bgSize: '200% 200%',
        dataAlt: 'Kanan atas kapal selam'
      },
      {
        id: 'ocean-2',
        name: 'Kapal Selam Kuning',
        targetSlot: 2,
        currentSlot: null,
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAm7SaOeGiAL2si-uL_RJ5PGsT9GeneKywSIzeIFEnLV9fLLPLC0HRXoM7mScQeIrGGGWVNg7NZ-sPWihc6REVy-jb3vGRUUWYffImXXpIeb1w26zDDY410JPyANqv3s1VzoXS_jpPvr9H9ZMr0KI1Kv3vFLJaMI4ZbINMOp7wCeJ6wP3WJDWR2ByVt6IWahr8L6E5Gqbg2cJ8LtTCToqkBn9yVQkAz1voUKke1mfuk3M075sPyOi8F',
        rotation: -4,
        bgPosition: '0% 100%',
        bgSize: '200% 200%',
        dataAlt: 'Kiri bawah kapal selam'
      },
      {
        id: 'ocean-3',
        name: 'Bintang Laut & Karal',
        targetSlot: 3,
        currentSlot: null,
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAm7SaOeGiAL2si-uL_RJ5PGsT9GeneKywSIzeIFEnLV9fLLPLC0HRXoM7mScQeIrGGGWVNg7NZ-sPWihc6REVy-jb3vGRUUWYffImXXpIeb1w26zDDY410JPyANqv3s1VzoXS_jpPvr9H9ZMr0KI1Kv3vFLJaMI4ZbINMOp7wCeJ6wP3WJDWR2ByVt6IWahr8L6E5Gqbg2cJ8LtTCToqkBn9yVQkAz1voUKke1mfuk3M075sPyOi8F',
        rotation: 8,
        bgPosition: '100% 100%',
        bgSize: '200% 200%',
        dataAlt: 'Kanan bawah kapal selam'
      }
    ]
  },
  {
    id: 'outer-space',
    name: 'Petualangan Luar Angkasa',
    description: 'Terbanglah melintasi bintang, planet merah bercincin, dan kendarai roket mini!',
    category: 'Space',
    bgImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBjVewStIzp6OPnvXb_i2zuL-8xidq70pj3KrDsJI245GiIeZXD-Y3S3hhTbcfRGqt-3okBI9hNKfxYgjm71AiFmHGeNGFk4aoLuvVH1CDAp-4fVHWCygygjvQoTI06ZVWksAKasXAw-krW9W1KxARrQT0ja8EpBJAhbFxvuZxx21lNnEzZoLj3ryCSaFSsB972FBDA6vnRkwwVjNaFlqcmWk8QRHw3D3bhShDt50Pi3lu2x6Z4pzE4',
    difficulty: 'Sulit',
    locked: true,
    levelRequired: 6,
    pieces: [
      {
        id: 'space-0',
        name: 'Komet Berpijar',
        targetSlot: 0,
        currentSlot: null,
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBjVewStIzp6OPnvXb_i2zuL-8xidq70pj3KrDsJI245GiIeZXD-Y3S3hhTbcfRGqt-3okBI9hNKfxYgjm71AiFmHGeNGFk4aoLuvVH1CDAp-4fVHWCygygjvQoTI06ZVWksAKasXAw-krW9W1KxARrQT0ja8EpBJAhbFxvuZxx21lNnEzZoLj3ryCSaFSsB972FBDA6vnRkwwVjNaFlqcmWk8QRHw3D3bhShDt50Pi3lu2x6Z4pzE4',
        rotation: -10,
        bgPosition: '0% 0%',
        bgSize: '200% 200%',
        dataAlt: 'Kiri atas luar angkasa'
      },
      {
        id: 'space-1',
        name: 'Planet Bercincin',
        targetSlot: 1,
        currentSlot: null,
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBjVewStIzp6OPnvXb_i2zuL-8xidq70pj3KrDsJI245GiIeZXD-Y3S3hhTbcfRGqt-3okBI9hNKfxYgjm71AiFmHGeNGFk4aoLuvVH1CDAp-4fVHWCygygjvQoTI06ZVWksAKasXAw-krW9W1KxARrQT0ja8EpBJAhbFxvuZxx21lNnEzZoLj3ryCSaFSsB972FBDA6vnRkwwVjNaFlqcmWk8QRHw3D3bhShDt50Pi3lu2x6Z4pzE4',
        rotation: 18,
        bgPosition: '100% 0%',
        bgSize: '200% 200%',
        dataAlt: 'Kanan atas luar angkasa'
      },
      {
        id: 'space-2',
        name: 'Astronot Leo',
        targetSlot: 2,
        currentSlot: null,
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBjVewStIzp6OPnvXb_i2zuL-8xidq70pj3KrDsJI245GiIeZXD-Y3S3hhTbcfRGqt-3okBI9hNKfxYgjm71AiFmHGeNGFk4aoLuvVH1CDAp-4fVHWCygygjvQoTI06ZVWksAKasXAw-krW9W1KxARrQT0ja8EpBJAhbFxvuZxx21lNnEzZoLj3ryCSaFSsB972FBDA6vnRkwwVjNaFlqcmWk8QRHw3D3bhShDt50Pi3lu2x6Z4pzE4',
        rotation: -6,
        bgPosition: '0% 100%',
        bgSize: '200% 200%',
        dataAlt: 'Kiri bawah luar angkasa'
      },
      {
        id: 'space-3',
        name: 'Roket Meluncur',
        targetSlot: 3,
        currentSlot: null,
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBjVewStIzp6OPnvXb_i2zuL-8xidq70pj3KrDsJI245GiIeZXD-Y3S3hhTbcfRGqt-3okBI9hNKfxYgjm71AiFmHGeNGFk4aoLuvVH1CDAp-4fVHWCygygjvQoTI06ZVWksAKasXAw-krW9W1KxARrQT0ja8EpBJAhbFxvuZxx21lNnEzZoLj3ryCSaFSsB972FBDA6vnRkwwVjNaFlqcmWk8QRHw3D3bhShDt50Pi3lu2x6Z4pzE4',
        rotation: 5,
        bgPosition: '100% 100%',
        bgSize: '200% 200%',
        dataAlt: 'Kanan bawah luar angkasa'
      }
    ]
  }
];
