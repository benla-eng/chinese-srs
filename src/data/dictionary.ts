export type HSKLevel = 'beginner' | 'intermediate' | 'advanced' | 'chengyu';
import { expandedBeginnerWords } from './expanded_beginner';
import { expandedIntermediateWords } from './expanded_intermediate';
import { expandedAdvancedWords } from './expanded_advanced';
import { expandedChengyuWords } from './expanded_chengyu';

export interface FlashcardData {
  id: string;
  hanzi: string;
  pinyin: string;
  english: string;
  usage: string;
  level: HSKLevel;
  history?: string; // For chengyu derivation
  isCommon?: boolean; // For common chengyu
}

export const dictionary: FlashcardData[] = [
  // Beginner (HSK 1-2)
  { id: 'b1', hanzi: '你好', pinyin: 'nǐ hǎo', english: 'Hello', usage: '你好，很高兴认识你。 (Hello, nice to meet you.)', level: 'beginner' },
  { id: 'b2', hanzi: '谢谢', pinyin: 'xièxie', english: 'Thank you', usage: '谢谢你的帮助。 (Thank you for your help.)', level: 'beginner' },
  { id: 'b3', hanzi: '再见', pinyin: 'zàijiàn', english: 'Goodbye', usage: '明天见，再见！ (See you tomorrow, goodbye!)', level: 'beginner' },
  { id: 'b4', hanzi: '什么', pinyin: 'shénme', english: 'What', usage: '这是什么？ (What is this?)', level: 'beginner' },
  { id: 'b5', hanzi: '名字', pinyin: 'míngzi', english: 'Name', usage: '你叫什么名字？ (What is your name?)', level: 'beginner' },
  { id: 'b6', hanzi: '今天', pinyin: 'jīntiān', english: 'Today', usage: '今天天气很好。 (Today the weather is very good.)', level: 'beginner' },
  { id: 'b7', hanzi: '喜欢', pinyin: 'xǐhuan', english: 'To like', usage: '我喜欢吃苹果。 (I like eating apples.)', level: 'beginner' },
  { id: 'b8', hanzi: '朋友', pinyin: 'péngyou', english: 'Friend', usage: '他是我的好朋友。 (He is my good friend.)', level: 'beginner' },
  { id: 'b9', hanzi: '米饭', pinyin: 'mǐfàn', english: 'Rice', usage: '我要一碗米饭。 (I want a bowl of rice.)', level: 'beginner' },
  { id: 'b10', hanzi: '学习', pinyin: 'xuéxí', english: 'To study/learn', usage: '我在学习中文。 (I am studying Chinese.)', level: 'beginner' },
  ...expandedBeginnerWords,

  // Intermediate (HSK 3-4)
  { id: 'i1', hanzi: '虽然', pinyin: 'suīrán', english: 'Although', usage: '虽然下雨了，但他还是去了。 (Although it rained, he still went.)', level: 'intermediate' },
  { id: 'i2', hanzi: '但是', pinyin: 'dànshì', english: 'But / However', usage: '我想去，但是我没有时间。 (I want to go, but I don\'t have time.)', level: 'intermediate' },
  { id: 'i3', hanzi: '发现', pinyin: 'fāxiàn', english: 'To discover/find out', usage: '我发现了一个好餐厅。 (I discovered a good restaurant.)', level: 'intermediate' },
  { id: 'i4', hanzi: '决定', pinyin: 'juédìng', english: 'To decide / Decision', usage: '我已经决定了。 (I have already decided.)', level: 'intermediate' },
  { id: 'i5', hanzi: '解决', pinyin: 'jiějué', english: 'To solve / Resolve', usage: '我们需要解决这个问题。 (We need to solve this problem.)', level: 'intermediate' },
  { id: 'i6', hanzi: '其实', pinyin: 'qíshí', english: 'Actually / In fact', usage: '其实我也不太懂。 (Actually, I don\'t really understand either.)', level: 'intermediate' },
  { id: 'i7', hanzi: '认为', pinyin: 'rènwéi', english: 'To think / To consider', usage: '我认为这是一个好主意。 (I think this is a good idea.)', level: 'intermediate' },
  { id: 'i8', hanzi: '难道', pinyin: 'nándào', english: 'Could it be that...?', usage: '难道你没听说过吗？ (Could it be you haven\'t heard?)', level: 'intermediate' },
  { id: 'i9', hanzi: '继续', pinyin: 'jìxù', english: 'To continue', usage: '我们吃完饭继续开会。 (We will continue the meeting after eating.)', level: 'intermediate' },
  { id: 'i10', hanzi: '甚至', pinyin: 'shènzhì', english: 'Even (to the point of)', usage: '他甚至不想跟我说话。 (He doesn\'t even want to speak to me.)', level: 'intermediate' },
  ...expandedIntermediateWords,

  // Advanced (HSK 5-6)
  { id: 'a1', hanzi: '矛盾', pinyin: 'máodùn', english: 'Contradiction / Conflict', usage: '他们之间有很大的矛盾。 (There is a big conflict between them.)', level: 'advanced' },
  { id: 'a2', hanzi: '哪怕', pinyin: 'nǎpà', english: 'Even if', usage: '哪怕失败了，我也要尝试。 (Even if I fail, I must try.)', level: 'advanced' },
  { id: 'a3', hanzi: '既然', pinyin: 'jìrán', english: 'Since / As', usage: '既然你来了，就吃完饭再走吧。 (Since you are here, eat before going.)', level: 'advanced' },
  { id: 'a4', hanzi: '尤其', pinyin: 'yóuqí', english: 'Especially', usage: '大家都喜欢他，尤其是孩子们。 (Everyone likes him, especially the kids.)', level: 'advanced' },
  { id: 'a5', hanzi: '稍微', pinyin: 'shāowēi', english: 'A little bit / Slightly', usage: '这件衣服稍微有点大。 (This shirt is slightly too big.)', level: 'advanced' },
  { id: 'a6', hanzi: '缺乏', pinyin: 'quēfá', english: 'To lack / Shortage', usage: '他缺乏工作经验。 (He lacks work experience.)', level: 'advanced' },
  { id: 'a7', hanzi: '至于', pinyin: 'zhìyú', english: 'As for / Regarding', usage: '至于明天的计划，我们再讨论。 (As for tomorrow\'s plan, we will discuss later.)', level: 'advanced' },
  { id: 'a8', hanzi: '一旦', pinyin: 'yídàn', english: 'Once / In case', usage: '一旦出现问题，马上联系我。 (Once there is a problem, contact me immediately.)', level: 'advanced' },
  { id: 'a9', hanzi: '始终', pinyin: 'shǐzhōng', english: 'From beginning to end / Always', usage: '他始终没有放弃。 (He never gave up from beginning to end.)', level: 'advanced' },
  { id: 'a10', hanzi: '未必', pinyin: 'wèibì', english: 'Not necessarily', usage: '有钱未必幸福。 (Having money is not necessarily happiness.)', level: 'advanced' },
  ...expandedAdvancedWords,
  ...expandedChengyuWords,
];
