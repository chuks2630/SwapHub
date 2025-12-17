'use client'
import React, { useState }from 'react';
import { t } from '@/utils';
import {createChestApi} from '@/utils/api';
import { Select, Button, Space, Form, Typography  } from 'antd';
const { Option } = Select;
const { Text } = Typography;

const ContentSix = ({handleGoBack, handleFullSubmission, matchCategory,  isAdPlaced}) => {
    const [groups, setGroups] = useState([
    { category_id: null, keywords: [], errors: {} }
  ]);

  const maxGroups = 4;
  const maxKeywords = 5;
  const maxKeywordLength = 20;

  const updateGroup = (index, field, value) => {
    const updated = [...groups];
    updated[index][field] = value;
    updated[index].errors = {}; // Reset errors on change
    setGroups(updated);
  };

  const addGroup = () => {
    if (groups.length >= maxGroups) return;
    setGroups([...groups, { category_id: null, keywords: [], errors: {} }]);
  };

  const removeGroup = (index) => {
    const updated = groups.filter((_, i) => i !== index);
    setGroups(updated);
  };

  const validate = () => {
    const updated = [...groups];
    let isValid = true;
    const usedCategories = new Set();

    groups.forEach((group, index) => {
      const errors = {};

      // Required category
      if (!group.category_id) {
        errors.category_id = "Please select a category.";
        isValid = false;
      }

      // Duplicate category
      if (usedCategories.has(group.category_id)) {
        errors.category_id = "This category is already used.";
        isValid = false;
      } else if (group.category_id) {
        usedCategories.add(group.category_id);
      }

      // Keyword checks
      if (!group.keywords || group.keywords.length === 0) {
        errors.keywords = "Please enter at least one keyword.";
        isValid = false;
      } else {
        const seen = new Set();
        for (let kw of group.keywords) {
          const clean = kw.trim().toLowerCase();
          if (seen.has(clean)) {
            errors.keywords = `Duplicate keyword "${kw}"`;
            isValid = false;
            break;
          }
          if (clean.length > maxKeywordLength) {
            errors.keywords = `Keyword "${kw}" is too long (max ${maxKeywordLength} chars).`;
            isValid = false;
            break;
          }
          seen.add(clean);
        }

        if (group.keywords.length > maxKeywords) {
          errors.keywords = `You can only add up to ${maxKeywords} keywords.`;
          isValid = false;
        }
      }

      updated[index].errors = errors;
    });

    setGroups(updated);
    return isValid;
  };

 const handleSubmit = () => {
  if (!validate()) return;

  const payload = groups.map(({ category_id, keywords }) => ({
    category_id,
    keywords,
  }));

  // No need to wait for state update
  if (typeof handleFullSubmission === 'function') {
    handleFullSubmission(payload);
  }
};


  const selectedCategoryIds = groups.map((g) => g.category_id).filter(Boolean);

    
    return (
        <>
        <div className="col-12">
            <div className="row formWrapper">
                <div className= "col-12">
                    <p>Select category and keywords for the desired exchange item</p><br/>
                    {groups.map((group, index) => (
                    <Space
                    key={index}
                    direction="vertical"
                    style={{ display: "flex", marginBottom: 20 }}
                    >
                    <Form.Item
                        label={`Group ${index + 1}: Category`}
                        validateStatus={group.errors?.category_id ? "error" : ""}
                        help={group.errors?.category_id}
                    >
                        <Select
                        style={{ width: 300 }}
                        placeholder="Select Category"
                        value={group.category_id}
                        onChange={(value) => updateGroup(index, "category_id", value)}
                        >
                        {matchCategory.map((cat) => (
                            <Option
                            key={cat.id}
                            value={cat.id}
                            disabled={
                                selectedCategoryIds.includes(cat.id) &&
                                cat.id !== group.category_id
                            }
                            >
                            {cat.name}
                            </Option>
                        ))}
                        </Select>
                    </Form.Item>

                    <Form.Item
                        label="Keywords"
                        validateStatus={group.errors?.keywords ? "error" : ""}
                        help={group.errors?.keywords}
                    >
                        <Select
                        mode="tags"
                        style={{ width: 300 }}
                        placeholder="Enter keywords"
                        value={group.keywords}
                        onChange={(value) => updateGroup(index, "keywords", value)}
                        />
                    </Form.Item>

                    <Button danger onClick={() => removeGroup(index)}>
                        Remove Group
                    </Button>
                    </Space>
                ))}

                {groups.length < maxGroups && (
                    <Button type="dashed" onClick={addGroup} style={{ marginBottom: 16 }}>
                    + Add Another Group
                    </Button>
                )}

                <br />


                <Text type="secondary" style={{ marginTop: 8, display: "block" }}>
                    Max {maxGroups} groups, and {maxKeywords} keywords per group
                </Text>
                    
                </div>

                <div className="col-12">
                    <div className="formBtns">
                        <button className='backBtn' onClick={handleGoBack}>{t('back')}</button>
                        <button className={isAdPlaced ? 'btn btn-secondary' : 'nextBtn'} onClick={handleSubmit} disabled={isAdPlaced}>{t('postNow')}</button>
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}
export default ContentSix