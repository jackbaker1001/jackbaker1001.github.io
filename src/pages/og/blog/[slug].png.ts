import type { APIContext } from 'astro';
import { getPosts, isHosted, formatDate } from '../../../lib/posts';
import { ogImage } from '../../../lib/og';

export async function getStaticPaths() {
  const posts = (await getPosts()).filter(isHosted);
  return posts.map((post) => ({ params: { slug: post.id }, props: { post } }));
}

export async function GET({ props }: APIContext) {
  const { post } = props as any;
  // thumbnail: `cardImage` if the post sets one, otherwise its cover; posts with neither get the plain card
  const image = (post.data.cardImage ?? post.data.cover)?.fsPath as string | undefined;
  const png = await ogImage({ kicker: `Blog · ${formatDate(post.data.date)}`, title: post.data.title, image });
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
}
