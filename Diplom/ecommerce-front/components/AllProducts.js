"use client";

import { useState, useMemo, useEffect } from "react";
import styled from "styled-components";
import Center from "./Centre";
import ProductsGrid from "./ProductsGrid";

const Section = styled.div`
  background-color: #fff;
  padding: 40px 0;
  min-height: calc(100vh - 200px);

  @media (max-width: 768px) {
    padding: 30px 0;
  }

  @media (max-width: 480px) {
    padding: 20px 0;
  }
`;

const Container = styled.div`
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 40px;
  align-items: start;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`;

const Sidebar = styled.div`
  background-color: #fff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  border: 1px solid #f0f0f0;
  position: sticky;
  top: 100px;
  max-height: calc(100vh - 120px);
  overflow-y: auto;

  @media (max-width: 968px) {
    position: static;
    max-height: none;
  }

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: #f5f5f5;
    border-radius: 3px;
  }

  &::-webkit-scrollbar-thumb {
    background: #ddd;
    border-radius: 3px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: #ccc;
  }
`;

const SidebarTitle = styled.h3`
  font-size: 20px;
  font-weight: 600;
  margin: 0 0 20px;
  color: #111;
  padding-bottom: 12px;
  border-bottom: 2px solid #f0f0f0;
`;

const CategoryList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const CategoryItem = styled.li`
  margin-bottom: 6px;
`;

const CategoryButton = styled.button`
  width: 100%;
  text-align: left;
  padding: 12px 16px;
  background-color: ${props => props.$active ? '#f8f8f8' : 'transparent'};
  color: ${props => props.$active ? '#222' : '#555'};
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 15px;
  font-weight: ${props => props.$active ? '600' : '500'};
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-left: ${props => props.$active ? '3px solid #222' : '3px solid transparent'};

  &:hover {
    background-color: #f8f8f8;
    color: #222;
  }
`;

const ExpandIcon = styled.span`
  font-size: 10px;
  transition: transform 0.2s ease;
  transform: ${props => props.$expanded ? 'rotate(90deg)' : 'rotate(0deg)'};
  margin-left: 8px;
  color: #999;
`;

const SubCategoryList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 6px 0 0 0;
  padding-left: 24px;
  max-height: ${props => props.$expanded ? '1000px' : '0'};
  opacity: ${props => props.$expanded ? '1' : '0'};
  overflow: hidden;
  transition: max-height 0.3s ease, opacity 0.2s ease;
`;

const SubCategoryItem = styled.li`
  margin-bottom: 4px;
`;

const SubCategoryButton = styled.button`
  width: 100%;
  text-align: left;
  padding: 10px 14px;
  background-color: ${props => props.$active ? '#f0f0f0' : 'transparent'};
  color: ${props => props.$active ? '#222' : '#666'};
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  font-weight: ${props => props.$active ? '600' : '400'};
  transition: all 0.2s ease;
  border-left: ${props => props.$active ? '2px solid #222' : '2px solid transparent'};

  &:hover {
    background-color: #f5f5f5;
    color: #222;
  }
`;

const ProductsContainer = styled.div`
  min-width: 0;
`;

const Title = styled.h2`
  font-size: 32px;
  font-weight: 500;
  margin: 0 0 30px;
  text-align: center;
  color: #111;

  @media (max-width: 768px) {
    font-size: 28px;
    margin: 0 0 20px;
  }

  @media (max-width: 480px) {
    font-size: 24px;
    margin: 0 0 15px;
  }
`;

export default function AllProducts({ products, categories = [] }) {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [expandedCategories, setExpandedCategories] = useState({});

  const categoryTree = useMemo(() => {
    const parentCategories = categories.filter(cat => !cat.parent);
    const childCategories = categories.filter(cat => cat.parent);
    
    return parentCategories.map(parent => ({
      ...parent,
      children: childCategories.filter(child => {
        const childParentId = child.parent?._id || child.parent;
        return childParentId && String(childParentId) === String(parent._id);
      })
    }));
  }, [categories]);

  const getAllCategoryIds = (categoryId) => {
    const categoryIds = [categoryId];
    const children = categories.filter(cat => {
      const parentId = cat.parent?._id || cat.parent;
      return parentId && String(parentId) === String(categoryId);
    });
    children.forEach(child => {
      categoryIds.push(child._id);
      const grandChildren = getAllCategoryIds(child._id);
      categoryIds.push(...grandChildren);
    });
    return categoryIds;
  };

  const filteredProducts = useMemo(() => {
    if (!selectedCategory) return products;
    
    const categoryIds = getAllCategoryIds(selectedCategory);
    return products.filter(product => {
      const productCategoryId = product.category?._id || product.category;
      if (!productCategoryId) return false;
      return categoryIds.some(id => String(id) === String(productCategoryId));
    });
  }, [products, selectedCategory, categories]);

  useEffect(() => {
    if (selectedCategory) {
      const parentCategory = categoryTree.find(cat => cat._id === selectedCategory);
      if (parentCategory && parentCategory.children && parentCategory.children.length > 0) {
        setExpandedCategories(prev => ({
          ...prev,
          [selectedCategory]: true
        }));
      }
    }
  }, [selectedCategory, categoryTree]);

  const handleCategoryClick = (categoryId, hasChildren, e) => {
    e.stopPropagation();
    
    if (hasChildren) {
      setExpandedCategories(prev => ({
        ...prev,
        [categoryId]: !prev[categoryId]
      }));
    }
    
    if (selectedCategory === categoryId) {
      setSelectedCategory(null);
      if (hasChildren) {
        setExpandedCategories(prev => ({
          ...prev,
          [categoryId]: false
        }));
      }
    } else {
      setSelectedCategory(categoryId);
      if (hasChildren) {
        setExpandedCategories(prev => ({
          ...prev,
          [categoryId]: true
        }));
      }
    }
  };

  const handleSubCategoryClick = (categoryId, e) => {
    e.stopPropagation();
    if (selectedCategory === categoryId) {
      setSelectedCategory(null);
    } else {
      setSelectedCategory(categoryId);
    }
  };

  return (
    <Section>
      <Center>
        <Title>All products</Title>
        <Container>
          {categoryTree.length > 0 && (
            <Sidebar>
              <SidebarTitle>Categories</SidebarTitle>
              <CategoryList>
                <CategoryItem>
                  <CategoryButton
                    $active={selectedCategory === null}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedCategory(null);
                      setExpandedCategories({});
                    }}
                  >
                    All Products
                  </CategoryButton>
                </CategoryItem>
                {categoryTree.map(category => {
                  const hasChildren = category.children && category.children.length > 0;
                  const isExpanded = expandedCategories[category._id] || false;
                  const isActive = selectedCategory === category._id;
                  
                  return (
                    <CategoryItem key={category._id}>
                      <CategoryButton
                        $active={isActive}
                        onClick={(e) => handleCategoryClick(category._id, hasChildren, e)}
                      >
                        <span>{category.name}</span>
                        {hasChildren && (
                          <ExpandIcon $expanded={isExpanded}>▶</ExpandIcon>
                        )}
                      </CategoryButton>
                      {hasChildren && (
                        <SubCategoryList $expanded={isExpanded}>
                          {category.children.map(subCategory => (
                            <SubCategoryItem key={subCategory._id}>
                              <SubCategoryButton
                                $active={selectedCategory === subCategory._id}
                                onClick={(e) => handleSubCategoryClick(subCategory._id, e)}
                              >
                                {subCategory.name}
                              </SubCategoryButton>
                            </SubCategoryItem>
                          ))}
                        </SubCategoryList>
                      )}
                    </CategoryItem>
                  );
                })}
              </CategoryList>
            </Sidebar>
          )}
          <ProductsContainer>
            {filteredProducts && filteredProducts.length > 0 ? (
              <ProductsGrid products={filteredProducts} />
            ) : (
              <p style={{ textAlign: 'center', color: '#666', marginTop: '20px', fontSize: '16px' }}>
                {selectedCategory ? 'No products in this category.' : 'No products available at the moment.'}
              </p>
            )}
          </ProductsContainer>
        </Container>
      </Center>
    </Section>
  );
}

