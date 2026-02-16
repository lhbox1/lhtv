var rule = {
author: '小可乐/2408/第2版',
title: '泥视频',
类型: '影视',
host: 'https://nivod.vip',
hostJs: '',
headers: {'User-Agent': 'MOBILE_UA'},
编码: 'utf-8',
timeout: 5000,

homeUrl: '/',
url: '/k/fyfilter/',
filter_url: '{{fl.cateId}}-{{fl.area}}-{{fl.by}}-{{fl.class}}-----fypage---{{fl.year}}',
detailUrl: '/index.php/vod/detail/id/fyid.html',
searchUrl: '/index.php/vod/search/page/fypage/wd/**.html',
searchable: 1, 
quickSearch: 1, 
filterable: 1, 

class_name: '电影&剧集&综艺&动漫',
class_url: '1&2&3&4',
filter_def: {
1: {cateId: '1'},
2: {cateId: '2'},
3: {cateId: '3'},
4: {cateId: '4'}
},
play_parse: true,
lazy: `js:
let kcode = JSON.parse(request(input).match(/var player_.*?=(.*?)</)[1]);
let kurl = kcode.url;
if (/\\.(m3u8|mp4)/.test(kurl)) {
    input = { jx: 0, parse: 0, url: kurl }
} else {
    input = { jx: 0, parse: 1, url: input }
}
`,

limit: 9,
double: false,
推荐: '.module-items.module-poster-items-base;a&&title;.lazyload&&data-original;.module-item-note&&Text;a&&href',
一级: '.module-items a;a&&title;.lazyload&&data-original;.module-item-note&&Text;a&&href',
二级: {
title: 'h1&&Text;.module-info-tag&&Text',
img: '.lazyload&&data-original',
desc: '.module-info-tag&&Text;.module-info-tag-link&&a:eq(0)&&Text;.module-info-tag-link&&a:eq(2)&&Text;.module-info-item-title:eq(1)&&Text;.module-info-item-title:eq(0)&&Text',
content: '.module-info-introduction-content&&Text',
tabs: '.module-tab-item',
tab_text: 'body&&Text',
lists: '.module-play-list:eq(#id)&&a',
list_text: 'body&&Text',
list_url: 'a&&href',
},
搜索: '.public-list-exp;a&&title;img&&data-src;.public-list-prb&&Text;a&&href',

filter:'H4sIAAAAAAAAA+2Y3U5iSRCA730Mrr3wHBR13mCfYTIX7CzJTHZ2NlFnE2NMUARBXUHjz7Dg346KzIiCOkaPA7wM3QfeYlu766dd9oSMZi423PFVnf6pqq6qbmYGQk7oxcuBmdCvsenQi9Dr6FTsp19Cg6H30d9iiv3andhdVvxH9N0HJXg5E3qvxCJ50kmc3IsVOKHZQSPOlGQi6WcWQeOSaquotKQaJc3SSateJE0ENX66Zk03hho5l5PxLbYQ7cEvrYnbO1KN00JHi0oDI4b4BvwNNsKN9KKS6Y8tL8NUNKGcP/W31kBOPvDra/5d0ciHlTWvZgfJ8++ik5PkeO3KYMc/8ruRGrAdDzoNtutBpwGNSCzJ+b+MzoAdGKMzYIcGxmnAcUvnfv0zjNOAe0mtd/Jl2IuGrpEz0NXZBuyzAOtpwDnProVXgTk12GEnv9wD6lZTInsBOg24nvdZ1DfpTBDbpwZ2qwF07cqxWAHvGMBxleNWYx/GaejJA3dZkbyB7WgAXWdnXX48MjoDOOfWYjvjwZwa0AONM3/jq6jXwAnI+EX2sP0Jz6MGtLKZUx4FKzXQGSjKnTU8Aw9gJ4+1sCXCORaa/hewyoCVaNGJWJTlWbEqVrwe86x1UxGFOsx9WOrkU7S/xirpDKCn98qkM4C647y8OQedBvJjVd420I8PgBHaPpLFU4iQBvTxco3WM4DjLqukM4Djjpp+tuJn8jAUmTJjXy43lemYHMA0/yaff5PPL/6sCu8YhmrAcY1LNY1Il1seVh0usmI4HYtOUAzl9nVn+6rHGLpD7jCWbPWTycMkD3O5S3KXyx2SO1w+RPIhJnfGUe6Mc/kYyce4fJTko1weIXmEy0dIPsLlZK/D7XXIXofb65C9DrfXIXsdbq9D9t53VR6nn6dZlFbXhZf9V5RkMS63qmaGqbfqUzwRxbifgAr95u3UJJ3T8wWRThnN5OvfJ2L3yw68GhwIuU+9zbArS6FOnZN5SJ6WVH6DPMIzkn1PEVAZrXIX5MNWVcDvw2ErQ0lO3ys3dcqnTEVLiOS1OEuABSPPeLMIqORBvUy3EzF3LRJZq8MY0VNvLoE3iYAOHXSTCLoNBd14gm4SQf03yH+t2wPqhAZwvc2U+hrW08C6JPnMQC+3IWWPzEMXMtD1cBnod9T/QUftNb79btvvtt27bfip3fY/umqYvc51UTA2U2SsruqOdc9ilyJvVYxwpPvpDz/jo7wTz/ilOJQhDbzcLuyxcqsA3X3WbFfTUC804Lj1ilyCx40B1NXm23MroNNATknKG2hDBliZ7XyCvRjgD9qzXdBpwDkLF+yJqAHHbezJK2w1GigQl63bHJbuB0Dbr/5WTRJs10ABv5HpbMtbp+ejJfrx7SqVVIO7H2ADXQ+rAXZg1dmktnMP/dLcL81PLM3DTy3N5CF15FteSeWY/PYFCqXDzy+TuyzPy0w+/ihPrNmG3UeZYmuHHuWDrQ0/X8kOKstBt2cVnfYBlHoDOOfqiZ+DEBlAXW7XP8V/7jSgqQH/h7ZzO+1VeDkYwDn3D0QBDouBXl44sujRq8IArhfwn13QK0ZUlZuuYD0NXHd0yXQK0J+HjdY3uLMaoNfdnkgXYJwGLM/ehahAazGAcxaWZB7alQHyS000t9EvD/Dj28lDlvXWTr7zpdJvJ/128j3tZGD2H0XAbdMoHAAA'
}