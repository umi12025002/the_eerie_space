
$(function() {

    // 検索対象の記事一覧
    const pages = [

        {
            title: "JEFF THE KILLER",
            keywords: "ジェフザキラー クリーピーパスタ creepypasta 怪談",
            url: "creepypasta/jeff-the-killer.html"
        },

        {
            title: "SLENDERMAN",
            keywords: "スレンダーマン クリーピーパスタ creepypasta 都市伝説",
            url: "creepypasta/slenderman.html"
        },

        {
            title: "THE BACKROOMS",
            keywords: "バックルーム リミナルスペース liminal space 異空間",
            url: "liminal/backrooms.html"
        },

        {
            title: "LIMINAL SPACE",
            keywords: "プールルーム リミナルスペース liminal space プール",
            url: "liminal/index.html"
        },

        {
            title: "JOHN TITOR",
            keywords: "ジョンタイター インターネットミステリー internet mystery タイムトラベル",
            url: "internet-mystery/john-titor.html"
        },

        {
            title: "PRIVATE",
            keywords: "PRIVATE private プライベート",
            url: "PRIVATE/index.html"
        },
        {
            title: "REPETITION",
            keywords: "REPETITION repetition 反復構造 リピティション 反復",
            url: "REPETITION/index.html"
        },
        {
            title: "UNRECORD",
            keywords: "UNRECORD unrecord 未記録  アンレコード",
            url: "UNRECORD/index.html"
        },
        {
            title: "INTERSECTION",
            keywords: "INTERSECTION intersection 交差点  インターセクション",
            url: "INTERSECTION/index.html"
        },
        {
            title: "THE ENTRANCE",
            keywords: "THE ENTRANCE ENTRANCE  the entrance theentrance 入り口 向こう側  エントランス",
            url: "THE ENTRANCE/index.html"
        }
        
    ];


    // URLから検索キーワードを取得
    const params = new URLSearchParams(window.location.search);
    const keyword = params.get("q");


    // 空欄の場合は404ページへ
    if (!keyword || keyword.trim() === "") {
        window.location.href = "404.html";
        return;
    }


    // 検索キーワードを表示
    $("#search-word").text('「' + keyword + '」の検索結果');


    // 大文字・小文字を区別せずに検索
    const searchWord = keyword.toLowerCase().trim();

    const results = pages.filter(function(page) {

        const target = (
            page.title + " " + page.keywords
        ).toLowerCase();

        return target.includes(searchWord);

    });


    // 検索結果が0件なら404ページへ
    if (results.length === 0) {
        window.location.href = "404.html";
        return;
    }


    // 検索結果を表示
    results.forEach(function(page) {

        const item = $("<div>").addClass("search-result");

        const link = $("<a>")
            .attr("href", page.url)
            .text(page.title);

        item.append(link);

        $("#search-results").append(item);

    });

});