import Link from "next/link";
import React from "react";
import ArticleCard from "./ArticleCard";

const BeautyArticle = () => {
  return (
    <div className="beauty-article-section mb-110">
      <div className="container-md container-fluid">
        <div className="section-title style-2 text-center">
          <h3>Our Beauty Article</h3>
        </div>

        <div className="row flex-lg-nowrap gap-4">
          <ArticleCard
            image={"/assets/img/home1/article-img1.png"}
            date={"20 July, 2025"}
            title={"Modern Salon Care for Everyday Use"}
            href="/blog"
            description={
              "Professional beauty care is the process offer creatain onet salon skincare solutions that deliver visible results......."
            }
            style="col-sm-4"
          ></ArticleCard>
          <ArticleCard
            image={"/assets/img/home1/article-img1.png"}
            date={"20 July, 2025"}
            title={"Modern Salon Care for Everyday Use"}
            href="/blog"
            description={
              "Professional beauty care is the process offer creatain onet salon skincare solutions that deliver visible results......."
            }
            style="col-sm-4"
          ></ArticleCard>
          <ArticleCard
            image={"/assets/img/home1/article-img1.png"}
            date={"20 July, 2025"}
            title={"Modern Salon Care for Everyday Use"}
            href="/blog"
            description={
              "Professional beauty care is the process offer creatain onet salon skincare solutions that deliver visible results......."
            }
            style="col-sm-4"
          ></ArticleCard>
        </div>
      </div>
    </div>
  );
};

export default BeautyArticle;
