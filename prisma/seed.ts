import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('开始填充数据库...')

  const chapters = [
    {
      title: '物质的性质',
      gradeLevel: 6,
      category: '基础物理',
      order: 1,
      description: '了解物质的基本性质和状态变化',
      topics: [
        {
          title: '物质的三态',
          content: '物质存在固态、液态、气态三种基本状态。每种状态有其独特的性质。固体有固定形状和体积，液体有固定体积但无固定形状，气体既无固定形状也无固定体积。',
          order: 1,
          formulas: [
            { name: '密度公式', expression: 'ρ = m/V', description: '密度等于质量除以体积' }
          ]
        },
        {
          title: '密度与测量',
          content: '密度是物质的基本属性之一，表示单位体积内物质的质量。通过测量物体的质量和体积可以计算其密度。',
          order: 2,
          formulas: []
        }
      ]
    },
    {
      title: '简单机械运动',
      gradeLevel: 7,
      category: '力学基础',
      order: 2,
      description: '学习物体运动的基本规律和描述方法',
      topics: [
        {
          title: '匀速直线运动',
          content: '物体沿着直线运动且速度大小保持不变的运动称为匀速直线运动。这是最简单的机械运动形式。',
          order: 1,
          formulas: [
            { name: '速度公式', expression: 'v = s/t', description: '速度等于路程除以时间' }
          ]
        },
        {
          title: '参照物与相对运动',
          content: '描述物体运动时，需要选择一个参照物。同一物体相对于不同参照物可能有不同的运动状态。',
          order: 2,
          formulas: []
        }
      ]
    },
    {
      title: '力与运动',
      gradeLevel: 8,
      category: '力学',
      order: 3,
      description: '深入理解力的概念和牛顿运动定律',
      topics: [
        {
          title: '牛顿第一定律',
          content: '任何物体都要保持匀速直线运动或静止状态，直到外力迫使它改变运动状态为止。这就是惯性定律。',
          order: 1,
          formulas: []
        },
        {
          title: '牛顿第二定律',
          content: '物体加速度的大小跟作用力成正比，跟物体的质量成反比，且与物体质量的倒数成正比。',
          order: 2,
          formulas: [
            { name: '牛顿第二定律', expression: 'F = ma', description: '力等于质量乘以加速度' }
          ]
        },
        {
          title: '牛顿第三定律',
          content: '相互作用的两个物体之间的作用力和反作用力总是大小相等，方向相反，作用在同一条直线上。',
          order: 3,
          formulas: []
        }
      ]
    },
    {
      title: '压强与浮力',
      gradeLevel: 9,
      category: '力学',
      order: 4,
      description: '学习压强的概念和阿基米德原理',
      topics: [
        {
          title: '固体压强',
          content: '压强是表示压力作用效果的物理量，与压力大小和受力面积有关。',
          order: 1,
          formulas: [
            { name: '压强公式', expression: 'P = F/S', description: '压强等于压力除以受力面积' }
          ]
        },
        {
          title: '阿基米德原理',
          content: '浸在液体中的物体受到向上的浮力，浮力的大小等于物体排开液体所受的重力。',
          order: 2,
          formulas: [
            { name: '浮力公式', expression: 'F浮 = ρ液gV排', description: '浮力等于液体密度乘以重力加速度乘以排开液体体积' }
          ]
        }
      ]
    },
    {
      title: '功和机械能',
      gradeLevel: 10,
      category: '能量学',
      order: 5,
      description: '学习功、功率和能量转化',
      topics: [
        {
          title: '功和功率',
          content: '功是力在空间上的积累效果，功率表示做功的快慢。',
          order: 1,
          formulas: [
            { name: '功的公式', expression: 'W = Fs', description: '功等于力乘以沿力方向的位移' },
            { name: '功率公式', expression: 'P = W/t', description: '功率等于功除以时间' }
          ]
        },
        {
          title: '动能与势能',
          content: '机械能包括动能和势能。动能是物体由于运动而具有的能量，势能包括重力势能和弹性势能。',
          order: 2,
          formulas: [
            { name: '动能公式', expression: 'Ek = ½mv²', description: '动能等于二分之一质量乘以速度平方' },
            { name: '重力势能', expression: 'Ep = mgh', description: '重力势能等于质量乘以重力加速度乘以高度' }
          ]
        }
      ]
    },
    {
      title: '电场与电路',
      gradeLevel: 11,
      category: '电磁学',
      order: 6,
      description: '学习电场的基本性质和电路分析方法',
      topics: [
        {
          title: '库仑定律',
          content: '真空中两个静止的点电荷之间的相互作用力，与它们的电荷量的乘积成正比，与它们的距离的二次方成反比。',
          order: 1,
          formulas: [
            { name: '库仑定律', expression: 'F = kQ₁Q₂/r²', description: '点电荷之间的相互作用力' }
          ]
        },
        {
          title: '欧姆定律',
          content: '在同一电路中，通过某段导体的电流跟这段导体两端的电压成正比，跟这段导体的电阻成反比。',
          order: 2,
          formulas: [
            { name: '欧姆定律', expression: 'I = U/R', description: '电流等于电压除以电阻' }
          ]
        }
      ]
    },
    {
      title: '电磁感应与电磁波',
      gradeLevel: 12,
      category: '电磁学',
      order: 7,
      description: '学习电磁感应现象和电磁波理论',
      topics: [
        {
          title: '法拉第电磁感应定律',
          content: '电磁感应现象是指闭合电路的一部分导体在磁场中作切割磁感线运动，导体中就会产生电流的现象。',
          order: 1,
          formulas: [
            { name: '法拉第定律', expression: 'ε = -dΦ/dt', description: '感应电动势等于磁通量变化率的负值' }
          ]
        },
        {
          title: '麦克斯韦方程组',
          content: '麦克斯韦方程组是描述电场、磁场与电荷、电流之间关系的方程组，预言了电磁波的存在。',
          order: 2,
          formulas: [
            { name: '电磁波速', expression: 'c = λf', description: '光速等于波长乘以频率' }
          ]
        }
      ]
    },
    {
      title: '经典力学进阶',
      gradeLevel: 12,
      category: '高等物理',
      order: 8,
      description: '拉格朗日力学与哈密顿力学导论',
      topics: [
        {
          title: '拉格朗日方程',
          content: '分析力学的基础，通过广义坐标描述系统的运动，提供了比牛顿力学更普适的方法。',
          order: 1,
          formulas: [
            { name: '拉格朗日量', expression: 'L = T - V', description: '拉格朗日量等于动能减势能' },
            { name: '欧拉-拉格朗日方程', expression: 'd/dt(∂L/∂q̇) - ∂L/∂q = 0', description: '分析力学的基本方程' }
          ]
        }
      ]
    }
  ]

  for (const chapter of chapters) {
    const createdChapter = await prisma.chapter.create({
      data: {
        title: chapter.title,
        gradeLevel: chapter.gradeLevel,
        category: chapter.category,
        order: chapter.order,
        description: chapter.description,
        topics: {
          create: chapter.topics.map(topic => ({
            title: topic.title,
            content: topic.content,
            order: topic.order,
            formulas: {
              create: topic.formulas
            }
          }))
        }
      }
    })
    console.log(`创建章节: ${createdChapter.title}`)
  }

  const hashedPassword = await bcrypt.hash('demo123456', 12)
  await prisma.user.create({
    data: {
      name: '演示用户',
      email: 'demo@physics.com',
      password: hashedPassword,
      grade: '10'
    }
  })
  console.log('创建演示用户: demo@physics.com / demo123456')

  console.log('数据库填充完成!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
