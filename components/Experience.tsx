import ExternalLink from './ExternalLink';

export default function Experience() {
  return (
    <section className="resume-section p-3 p-lg-5 d-flex justify-content-center" id="experience">
      <div className="w-100">
        <h2 className="mb-5">🐾 experiences</h2>

        <div className="resume-item d-flex flex-column flex-md-row justify-content-between mb-5">
          <div className="resume-content">
            <h3>Web Development</h3>
            <p className="ml-3">BtoCアプリ、BtoBアプリの開発をしています。<br />
              フロントエンドはReact(Next.js)、バックエンドはPHP(Laravel), Ruby(Ruby On Rails)を使うことが多いです。<br />
              クラウド会計システムの会社でパブリックAPIの開発をしていました(Ruby On Rails)。<br />
            </p>
            <p className="ml-3">
              <ExternalLink href="https://unknownspace.hatenablog.com/">個人の技術ブログ<small>（新しいタブで開きます）</small></ExternalLink><br />
              <ExternalLink href="https://developers.freee.co.jp/entry/public_api_versioning">企業テックブログ<small>（新しいタブで開きます）</small></ExternalLink>
            </p>
          </div>
        </div>
        <div className="resume-item d-flex flex-column flex-md-row justify-content-between mb-5">
          <div className="resume-content">
            <h3>Mobile App Development</h3>
            <div className="subheading mb-3">React Native</div>
            <p className="ml-3">
              モバイルアプリのアーキテクチャ設計、実装など
            </p>
            <ul>
              <li>iOS/Androidで音声ストリームを制御して電話の受話口から音源ソースの音を出力するプラグイン実装</li>
              <li>WebViewでのJavaScriptのインジェクトを使ったコンテンツの各種拡張</li>
              <li>ネイティブGoogleMapの組み込み</li>
              <li>プッシュ通知対応</li>
              <li>QRコードの読み取りでアプリ内機能 or App Storeへジャンプ(deep links)</li>
              <li>Firebaseを使ったユーザーエンゲージメントの分析サポート</li>
            </ul>
            <div className="subheading mb-3">Cocos2d(-x)</div>
            <p className="ml-3">個人でゲームを作りアプリストアに公開していました（現在は公開していません）。<br />
            </p>
            <img className="game_ss" alt="潜水艦ゲーム(1)" src="/img/app_1_1.png" />{' '}
            <img className="game_ss" alt="潜水艦ゲーム(2)" src="/img/app_1_2.png" />{' '}
            <img className="game_ss" alt="潜水艦ゲーム(3)" src="/img/app_1_3.png" />{' '}
            <img className="game_ss" alt="音感(音当て)ゲーム" src="/img/app_2_1.png" />{' '}
            <img className="game_ss" alt="ミサイルコマンダーのコピーゲーム" src="/img/app_3_1.png" />
          </div>
        </div>

        <div className="resume-item d-flex flex-column flex-md-row justify-content-between mb-5">
          <div className="resume-content">
            <h3>Domain Knowledge</h3>
            <div className="subheading mb-3">Accounting Service</div>
            <p className="ml-3">Webベース会計サービスのPublic API/公式アプリストア開発<br />
            </p>
            <div className="subheading mb-3">Game App Development</div>
            <p className="ml-3">ソーシャルゲームのサーバーAPI機能開発<br />
            </p>
            <div className="subheading mb-3">Manager/Generalist</div>
            <p className="ml-3">SIerでの各種案件のプロジェクトマネジメントとシステム設計開発<br />
            </p>
            <div className="subheading mb-3">Production Control</div>
            <p className="ml-3">大手家電メーカーでのFAシステム/生産管理システムのプロジェクトマネジメント設計開発<br />
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
